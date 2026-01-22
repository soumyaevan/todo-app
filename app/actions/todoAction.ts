"use server";

import { eq, not } from "drizzle-orm";
import { revalidatePath } from "next/cache";
import { todo } from "@/db/schema";
import { db } from "@/db/db";
import { auth } from "@/lib/auth";
import { headers } from "next/headers";

export const getData = async () => {
  const session_data = await auth.api.getSession({
    headers: await headers(),
  });
  if (!session_data || !session_data.user) {
    throw new Error("Unauthorized");
  }
  const data = await db
    .select()
    .from(todo)
    .where(eq(todo.userId, session_data.user.id));
  return data;
};

export const addTodo = async (text: string) => {
  const session_data = await auth.api.getSession({
    headers: await headers(),
  });
  if (!session_data || !session_data.user) {
    throw new Error("Unauthorized");
  }
  const result = await db
    .insert(todo)
    .values({
      text: text,
      userId: session_data.user.id,
    })
    .returning();
  revalidatePath("/dashboard");
  return result[0];
};

export const deleteTodo = async (id: number) => {
  const session_data = await auth.api.getSession({
    headers: await headers(),
  });
  if (!session_data || !session_data.user) {
    throw new Error("Unauthorized");
  }
  await db.delete(todo).where(eq(todo.id, id));

  revalidatePath("/dashboard");
};

export const toggleTodo = async (id: number) => {
  const session_data = await auth.api.getSession({
    headers: await headers(),
  });
  if (!session_data || !session_data.user) {
    throw new Error("Unauthorized");
  }
  await db
    .update(todo)
    .set({
      done: not(todo.done),
    })
    .where(eq(todo.id, id));

  revalidatePath("/dashboard");
};

export const editTodo = async (id: number, text: string) => {
  const session_data = await auth.api.getSession({
    headers: await headers(),
  });
  if (!session_data || !session_data.user) {
    throw new Error("Unauthorized");
  }
  await db
    .update(todo)
    .set({
      text: text,
    })
    .where(eq(todo.id, id));

  revalidatePath("/dashboard");
};
