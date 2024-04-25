import { auth } from "@/auth";

export default async function AppPage () {
  const session = await auth();

  return (
    <div className="flex justify-center items-center ">
      <button className="w-[280px] bg-blue-600 text-white py-2 px-6 mt-20">Run Test</button>
    </div>
  );
}
