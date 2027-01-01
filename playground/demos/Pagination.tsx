import { useState } from "react";
import { Pagination } from "@novix-ui/react";

const total = 3;

export default function Demo() {
  const [page, setPage] = useState(1);

  return (
    <div className="flex flex-col items-center gap-3">
      <Pagination page={page} total={total} onChange={setPage} />
      <p role="status" className="text-sm text-muted-foreground">
        Page {page} of {total}
      </p>
    </div>
  );
}
