"use client";
import { useRouter } from "next/navigation";

export default function ModalBackdrop({
  children,
}: {
  children: React.ReactNode;
}) {
  const router = useRouter();
  return (
    <div className="modal-backdrop" onClick={() => router.back()}>
      {children}
    </div>
  );
}
