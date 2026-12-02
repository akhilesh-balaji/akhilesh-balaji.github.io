import Social from "./Social.tsx";

export default function Footer() {
  return (
    <div class="max-w rounded-3xl border-2 flex flex-col-reverse sm:flex-row items-stretch sm:items-center gap-3 sm:gap-0 mx-auto px-6 py-4 sm:py-2 md:py-0 my-0 mt-4 border-neutral w-full text-lg">
      <div class="flex flex-col items-center sm:items-stretch text-center sm:text-left w-full sm:w-auto sm:flex-1 whitespace-nowrap">
        <p>&copy; <em class="italic">Akhilesh Balaji, 2026.</em></p>
      </div>
      <div class="w-full min-[540px]:w-auto self-center sm:self-auto sm:ml-auto sm:shrink-0 max-sm:[&>*]:!flex max-sm:[&>*]:!flex-row max-sm:[&>*]:!flex-nowrap max-[539px]:[&>*]:!justify-between">
        <Social />
      </div>
    </div>
  );
}
