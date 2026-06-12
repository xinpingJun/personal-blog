import { NextResponse } from "next/server";
import { getAllSkills } from "@/lib/skills";

export async function GET() {
  const skills = await getAllSkills("zh");
  return NextResponse.json(skills);
}
