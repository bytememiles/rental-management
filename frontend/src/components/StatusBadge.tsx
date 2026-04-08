import { Badge } from "@chakra-ui/react";
import { useEffect, useState } from "react";
import { client } from "../api/client";

export function StatusBadge() {
  const [status, setStatus] = useState<boolean | null>(null);

  useEffect(() => {
    const check = () =>
      client
        .get("/up")
        .then(() => setStatus(true))
        .catch(() => setStatus(false));

    check();
    const id = setInterval(check, 30_000);
    return () => clearInterval(id);
  }, []);

  if (status === null) {
    return (
      <Badge colorPalette="gray" variant="subtle">
        checking...
      </Badge>
    );
  }

  return status ? (
    <Badge colorPalette="green" variant="subtle">
      connected
    </Badge>
  ) : (
    <Badge colorPalette="red" variant="subtle">
      offline
    </Badge>
  );
}
