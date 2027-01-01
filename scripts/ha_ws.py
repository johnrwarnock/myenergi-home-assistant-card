"""Tiny stdlib-only Home Assistant websocket client, run *inside* the SSH add-on.

Uses $SUPERVISOR_TOKEN through the Supervisor proxy, so no long-lived token ever
leaves HA. Reads JSON commands from a file argument (a list of WS messages without
ids) and prints each result as JSON.

  Used by sync-test-view.py and bump-resource.py, which copy it to HA and run it there.
"""
import base64, json, os, socket, struct, sys

HOST, PORT, PATH = "supervisor", 80, "/core/websocket"


class WS:
    def __init__(self):
        self.s = socket.create_connection((HOST, PORT), timeout=30)
        key = base64.b64encode(os.urandom(16)).decode()
        self.s.sendall(
            (f"GET {PATH} HTTP/1.1\r\nHost: {HOST}\r\nUpgrade: websocket\r\n"
             f"Connection: Upgrade\r\nSec-WebSocket-Key: {key}\r\n"
             "Sec-WebSocket-Version: 13\r\n\r\n").encode())
        resp = b""
        while b"\r\n\r\n" not in resp:
            resp += self.s.recv(1)
        if b" 101 " not in resp.split(b"\r\n")[0]:
            raise SystemExit(f"handshake failed: {resp[:200]!r}")
        self.buf = b""

    def _read(self, n):
        while len(self.buf) < n:
            chunk = self.s.recv(65536)
            if not chunk:
                raise SystemExit("connection closed")
            self.buf += chunk
        out, self.buf = self.buf[:n], self.buf[n:]
        return out

    def send(self, obj):
        data = json.dumps(obj).encode()
        hdr = bytes([0x81])
        n = len(data)
        if n < 126:
            hdr += bytes([0x80 | n])
        elif n < 65536:
            hdr += bytes([0x80 | 126]) + struct.pack(">H", n)
        else:
            hdr += bytes([0x80 | 127]) + struct.pack(">Q", n)
        mask = os.urandom(4)
        self.s.sendall(hdr + mask + bytes(b ^ mask[i % 4] for i, b in enumerate(data)))

    def recv(self):
        msg = b""
        while True:
            b1, b2 = self._read(2)
            n = b2 & 0x7F
            if n == 126:
                n = struct.unpack(">H", self._read(2))[0]
            elif n == 127:
                n = struct.unpack(">Q", self._read(8))[0]
            payload = self._read(n)
            op = b1 & 0x0F
            if op == 0x8:
                raise SystemExit("server closed connection")
            if op in (0x9, 0xA):  # ping/pong: ignore
                continue
            msg += payload
            if b1 & 0x80:
                return json.loads(msg)


def main():
    cmds = json.load(open(sys.argv[1]))
    ws = WS()
    assert ws.recv()["type"] == "auth_required"
    ws.send({"type": "auth", "access_token": os.environ["SUPERVISOR_TOKEN"]})
    if ws.recv()["type"] != "auth_ok":
        raise SystemExit("auth failed")
    results = []
    for i, c in enumerate(cmds, 1):
        ws.send({"id": i, **c})
        while True:
            r = ws.recv()
            if r.get("id") == i and r.get("type") == "result":
                break
        results.append({"type": c["type"], "success": r["success"],
                        "result": r.get("result"), "error": r.get("error")})
    print(json.dumps(results))


if __name__ == "__main__":
    main()
