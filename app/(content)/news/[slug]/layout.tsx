import NonModalLoader from "@/components/loading";
import ModalLoader from "./@modal/loading";
import { Suspense } from "react";

export default function NewsItemLayout({
  children,
  modal,
}: {
  children: React.ReactNode;
  modal: React.ReactNode;
}) {
  return (
    <div
      style={{
        position: "relative",
        width: "100%",
        height: "100%",
      }}
    >
      {modal ? (
        children
      ) : (
        <Suspense
          key={modal ? "with-modal-children" : "no-modal-children"}
          fallback={<NonModalLoader />}
        >
          {children}
        </Suspense>
      )}
      <Suspense
        key={modal ? "with-modal" : "no-modal"}
        fallback={<ModalLoader />}
      >
        {modal}
      </Suspense>
    </div>
  );
}
