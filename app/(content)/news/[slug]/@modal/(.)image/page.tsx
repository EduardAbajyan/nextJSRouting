import { getNewsItem } from "@/lib/news";
import classes from "./page.module.css";
import { notFound } from "next/navigation";
import ModalBackdrop from "@/components/news-for-news-page/modal-backdrop";
import Image from "next/image";

export default async function InterceptedImagePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const item = await getNewsItem(slug);

  if (!item) {
    notFound();
  }

  return (
    <>
      <ModalBackdrop>
        <dialog className="modal" open>
          <div className={classes.imageDiv}>
            <h1 className={classes.title}>{item.title}</h1>
            <Image
              src={item.image}
              alt={item.title}
              className={classes.image}
              width={1200}
              height={800}
              sizes="(max-width: 768px) 100vw, 800px"
            />
          </div>
        </dialog>
      </ModalBackdrop>
    </>
  );
}