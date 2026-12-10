"use client";

import { useEffect, useState } from "react";

type Chosen = { file: File; url: string };

export function useProfilePicture(savedUrl?: string | null) {
  const [chosen, setChosen] = useState<Chosen | null>(null);
  const [removed, setRemoved] = useState(false);

  useEffect(() => {
    const url = chosen?.url;
    return () => {
      if (url) URL.revokeObjectURL(url);
    };
  }, [chosen]);

  function select(file: File) {
    setChosen({ file, url: URL.createObjectURL(file) });
    setRemoved(false);
  }

  function remove() {
    setChosen(null);
    setRemoved(true);
  }

  return {
    previewUrl: removed ? null : (chosen?.url ?? savedUrl ?? null),
    file: chosen?.file,
    removeSaved: removed && Boolean(savedUrl),
    select,
    remove,
  };
}
