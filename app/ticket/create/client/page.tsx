"use client";

import { createTicket } from "@/lib/actions";
import { useRouter } from "next/navigation";

function Page() {
    const router = useRouter();

    // this won't work when we disable the javascript on browser, but it will work when we enable the javascript
    // the reason behind this is -> the js is not available but the other file would work because its calling the server action.
    async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
        e.preventDefault();
        const formData = new FormData(e.currentTarget);

        await createTicket(formData);
    }

    return (
        <main className="flex min-h-screen flex-col items-center gap-10 p-24 max-w-5xl mx-auto">
            <h1 className="text-5xl font-bold text-left w-full">
                New Ticket (client)
            </h1>
            <p> this won't work when we disable the javascript on browser, but it will work when we enable the javascript </p>

            <form onSubmit={handleSubmit} className="flex flex-col gap-5 w-full">
                <div className="space-y-2">
                    <label htmlFor="name" className="font-medium">
                        Name
                    </label>
                    <input
                        type="text"
                        name="name"
                        className="w-full h-10 px-3 border border-zinc-400"
                    />
                </div>

                <div className="space-y-2">
                    <label htmlFor="type" className="font-medium">
                        Type
                    </label>

                    <input
                        type="text"
                        name="type"
                        className="w-full h-10 px-3 border border-zinc-400"
                    />
                </div>
                <button type="submit" className="text-green-700">
                    Submit
                </button>
            </form>
        </main>
    );
}

export default Page;