import { Link } from "react-router-dom";

export function RingButton({link, text}) {
  return (
    <Link href={link}>
      <div className="rounded-3xl mx-6 p-8 ring-1 ring-button transition">
        <h3 className="text-lg font-semibold leading-8">{text}</h3>
      </div>
    </Link>
  );
}

export function CallToActionButton({link, text}) {
  return (
    <Link href={link} className="block px-4 py-2 bg-action rounded-lg shadow-2xl text-white hover:bg-action/80">
        {text}
    </Link>
  );
}


/* 
  buttonArray={[
    { text: "Email", path: "mailto:benhanley321@gmail.com" },
    { text: "LinkedIn", path: "https://www.linkedin.com/in/ben-hanley-524b94253/" },
    { text: "Github", path: "https://github.com/b-a-hanley" },
    { text: "PDF CV", path: "/cv.pdf" }
  ]}
*/
export function ButtonGroup({text = "More", buttonArray, orientation="flex"}) {
  if (orientation=="flex") {
    return (
      <>
        <p className="mt-2 py-4 text-xl sm:text-2xl font-bold tracking-tight text-colour">
          {text}
        </p>

        <div className="flex flex-col sm:flex-row gap-2 w-full">
          {buttonArray.map((btn, index) => (
            <Link
              key={index}
              href={btn.path}
              onClick={btn.onClick} 
              className={`
                ${
                  btn.active
                    ? "bg-primary text-black"
                    : "bg-white text-black hover:bg-zinc-100"
                }
                flex-1 text-center px-2 py-2 text-sm font-medium bg-action hover:bg-action
                ${index === 0 ? "rounded-t-lg sm:rounded-l-lg sm:rounded-tr-none sm:rounded-br-none" : ""}
                ${index === buttonArray.length - 1 ? "rounded-b-lg sm:rounded-r-lg sm:rounded-tl-none sm:rounded-bl-none" : ""}
                ${index !== 0 && index !== buttonArray.length - 1 ? "rounded-none" : ""}
              `}
            >
              {btn.text}
            </Link>
          ))}
        </div>
      </>
    );
  }
  else if (orientation=="horizontal") {
    return (
      <>
        <p className="md:mt-2 sm:mt-0 md:py-4 sm:py-0 text-xl sm:text-2xl font-bold tracking-tight text-colour">
          {text}
        </p>

        <div className="flex flex-row gap-2 w-full">
          {buttonArray.map((btn, index) => (
            <Link
              key={index}
              href={btn.path}
              onClick={btn.onClick} 
              className={`
                flex-1 text-center px-2 py-2 text-sm font-medium transition
                ${
                  btn.active
                    ? "bg-primary text-black"
                    : "bg-white text-black hover:bg-zinc-100"
                }
                ${index === 0 ? "rounded-l-lg" : ""}
                ${index === buttonArray.length - 1 ? "rounded-r-lg" : ""}
              `}
            >
              {btn.text}
            </Link>
          ))}
        </div>
      </>
    );
  }

}

/* 
  buttonArray={[
    { text: "Email", path: "mailto:benhanley321@gmail.com" },
    { text: "LinkedIn", path: "https://www.linkedin.com/in/ben-hanley-524b94253/" },
    { text: "Github", path: "https://github.com/b-a-hanley" },
    { text: "PDF CV", path: "/cv.pdf" }
  ]}
*/
export function FooterButtons({buttonArray}) {
  return (
    <>
      <div className="mx-auto max-w-4xl px-2 py-12 text-center">
        <p className="mt-2 text-2xl font-bold tracking-tight text-colour sm:text-2xl">Read more</p>
      </div>
      <div className="mt-6 grid md:grid-cols-2 gap-4">
        {buttonArray.map((btn) => (
          <Link href={btn.path}>
            <div className="rounded-3xl mx-6 p-8 ring-1 ring-button transition">
              <h3 className="text-lg font-semibold leading-8">{btn.text}</h3>
            </div>
          </Link>
        ))}
      </div>
    </>
  );
}

// buttonArray = {[
//   {
//     path: "/st-marys/media/psalm-45",
//     title: "The Upside Down Kingdom of God",
//     text: `The series explores how God’s kingdom reverses normal expectations, where the servant becomes the one truly exalted.
// It calls believers to live this “upside down” way—rejecting status and choosing humility, obedience, and service like Jesus.`,
//     imagePath: "/Church1.png",
//   },
//   {
//     path: "/st-marys/media/psalm-45",
//     title: "Easter series",
//     text: `This sermon series explores what it means to walk closer to God in everyday life, moving from understanding that life happens, to learning to be guided by the Holy Spirit. It then calls us into intentional spiritual discipline and solitude, where we are shaped into the life God has planned for us.`,
//     imagePath: "/Church2.png",
//   },
//   {
//     path: "/st-marys/media/psalm-45",
//     title: "The Golden Triangle",
//     text: `The “golden triangle” from Dallas Willard shows how real spiritual change happens. We are transformed through trials (James 1), life in the Spirit (Galatians 5), and intentional disciplines (Colossians 3). All three work together to form Christlike character.`,
//     imagePath: "/Church3.png",
//   },
// ]}
export function VideoButtons({buttonArray}) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-stretch mt-12 px-6">
      {buttonArray.map((item, index) => (
        <div
          key={index}
          className="flex p-10 bg-white ring-button flex-col shadow-xl justify-center rounded-lg md:justify-start"
        >
          <Link href={item.path}>
            <img src={item.imagePath} alt={item.title} />
            <p className="mt-2 text-2xl font-bold tracking-tight sm:text-3xl">
              {item.title}
            </p>
            <p className="mt-6 text-lg leading-8">
              {item.text}
            </p>
          </Link>
        </div>
      ))}
    </div>
  );
}