import { NextRequest, NextResponse } from "next/server";

const BACKEND_URL = process.env.BACKEND_URL;

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);

    // Endpoint type lo
    const endpoint = searchParams.get("endpoint");
    const name = searchParams.get("name");
    const range = searchParams.get("range");

    let url = "";

    // Endpoint build karo
    if (endpoint === "all") {
      url = `${BACKEND_URL}/stats/all`;

    } else if (endpoint === "user" && name) {
      url = `${BACKEND_URL}/stats/user/${name}`;

    } else if (endpoint === "filter" && range) {
      url = `${BACKEND_URL}/stats/filter?range=${range}`;

    } else if (endpoint === "user-filter" && name && range) {
      url = `${BACKEND_URL}/stats/user/${name}/filter?range=${range}`;

    } else {
      return NextResponse.json(
        { error: "Invalid endpoint" },
        { status: 400 }
      );
    }

    // Backend se data lo
    const response = await fetch(url, {
      cache: "no-store",
    });

    if (!response.ok) {
      return NextResponse.json(
        { error: "Backend error" },
        { status: response.status }
      );
    }

    const data = await response.json();
    return NextResponse.json(data);

  } catch (error) {
    return NextResponse.json(
      { error: "Something went wrong" },
      { status: 500 }
    );
  }
}