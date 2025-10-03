'use server';

import { read } from "fs";
import { readFile, writeFile } from "./helpers";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";


export async function createTicket(formData: FormData) {
    const name = formData.get('name') as string;
    const status = formData.get('status') as string;
    const type = formData.get('type') as string;

    const tickets = readFile();

    const id = Object.keys(tickets).length ? Math.max(...Object.keys(tickets).map(Number)) + 1 : 1;

    tickets[id] = { id, name, type, status: 'open' };

    writeFile(tickets);


    redirect('/')
}

export async function deleteTicket(id: number) {
    const tickets = readFile();
    delete tickets[id];
    writeFile(tickets);

    revalidatePath('/');
}

export async function updateTicket(id: number, status: string) {
    const tickets = readFile();
    tickets[id].status = status;
    writeFile(tickets);
    revalidatePath('/');
}