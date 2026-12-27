import { Download, BookOpen, ArrowRight, ChevronRight } from "lucide";
import { books, bookSet, edition, pageCount } from "./books.js";
import "./workbooks.css";

export function workbooks({ back, icon, go, state }) {
  const download = (book, key) =>
    `<a class="btn ${key ? "" : "primary"}" href="./workbooks/${book.filename}${key ? "-key" : ""}.pdf" aria-label="Year ${book.year} ${key ? "answer key" : "workbook"} PDF" download>${icon(key ? BookOpen : Download, 17)}${key ? "Answer key" : "Workbook"} <small>PDF</small></a>`;
  const chapter = (p, i) => {
    const url = bookSet(p);
    const stored = state.sets.find((r) => r.key === url.slice(4));
    const answered = stored?.answers.filter((v) => v !== null).length;
    return go(
      url,
      `<span><strong>${p.title}</strong><small>Pages ${i * 3 + 2}–${i * 3 + 4} · Set ${edition(p).seed}${answered ? " · " + answered + "/8 answered" : ""}</small></span>${icon(ChevronRight, 18)}`,
      "entry",
    );
  };
  return `<section class="wrap section books">
 ${back("practice", "Practice sets")}<h1>Workbooks</h1>
 <p>Each ${pageCount(books[0])}-page workbook has 48 questions, 12 lab challenges and six programming tasks. Print a copy or open the matching practice sets below. The answer keys include worked diagrams and sample measurements.</p>
 <div class="book-grid">${books
   .map(
     (book) => `<article class="panel book">
 <img src="./art/${book.cover}.webp" alt="">
 <div class="category">Year ${book.year} <i></i> ${book.year <= 2 ? "Core" : "Advanced"}</div>
 <h2>${book.title}</h2><p>${book.description}</p>
 <div class="actions">${download(book, false)}${download(book, true)}</div>
 <details><summary>Practise online <span>${book.paths.length} sets</span></summary>
 ${book.paths.map(chapter).join("")}</details>
 </article>`,
   )
   .join("")}</div>
 <h2>Making your own worksheet?</h2><p>Pick a topic and set number. Share a link with your class or print the questions and keep the solutions on a separate page.</p>
 ${go("practice", "Build a set " + icon(ArrowRight, 17), "btn primary")}
 </section>`;
}
