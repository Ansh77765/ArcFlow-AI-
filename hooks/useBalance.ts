"use client";

import { useEffect, useState } from "react";
import { company } from "@/lib/mockData";

type BalanceState = {
  balance: number | null;
  live: boolean;
  loading: boolean;
};

export function useBalance() {
  const [state, setState] = useState<BalanceState>({
    balance: null,
    live: false,
    loading: true,
  });

  useEffect(() => {
    let cancelled = false;

    fetch("/api/balance")
      .then((r) => r.json())
      .then((data) => {
        if (cancelled) return;
        setState({
          balance: data.balance,
          live: Boolean(data.live),
          loading: false,
        });
      })
      .catch(() => {
        if (cancelled) return;
        setState({
          balance: company.balance,
          live: false,
          loading: false,
        });
      });

    return () => {
      cancelled = true;
    };
  }, []);

  return state;
}
