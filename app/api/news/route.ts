import { NextResponse } from "next/server"
import * as cheerio from "cheerio"

export async function GET() {

  try {

    const response = await fetch("https://sotpost.com")

    const html = await response.text()

    const $ = cheerio.load(html)

    const articles: any[] = []

    $("article").each((index, element) => {

      const title =
        $(element).find("h2").first().text().trim() ||
        $(element).find("h3").first().text().trim()

      const image =
        $(element).find("img").attr("src") ||
        ""

      const link =
        $(element).find("a").first().attr("href") ||
        "https://sotpost.com"

      if (
        title &&
        image &&
        title.length > 10
      ) {

        articles.push({
          title,
          image,
          link,
        })

      }

    })

    return NextResponse.json(
      articles.slice(0, 5)
    )

  } catch (error) {

    console.log(error)

    return NextResponse.json([])

  }

}