
import Image from "next/image";

export default function Home() {
  return (
    <header className="Hero w-full min-h-[calc(100svh-80px)] flex items-center px-5 sm:px-8 lg:px-12">

      <main className="
        Section-head
        grid grid-cols-1 md:grid-cols-[1.15fr_0.85fr]
        items-center
        gap-12 lg:gap-16
        w-full max-w-[1200px]
        mx-auto
        py-14 sm:py-16 lg:py-20
      ">

        {/* COLUMNA IZQUIERDA */}
        <section className="
          w-full
          flex flex-col
          items-center md:items-start
          text-center md:text-left
        ">

          <p className="
            text-[#12D22A]
            text-base sm:text-lg
            font-medium
            tracking-wide
          ">
            &gt;<span className="animate-blink">_</span> Bienvenido. 👋
          </p>

          <div className="mt-7 sm:mt-9">

            <h1 className="
              text-3xl sm:text-4xl lg:text-5xl xl:text-6xl
              font-normal
              leading-tight
            ">
              Soy{" "}
              <span className="
                nombre
                font-bold
                bg-gradient-to-r
                from-fuchsia-500
                via-violet-500
                to-blue-500
                bg-clip-text
                text-transparent
              ">
                Ramón García
              </span>
            </h1>

            <h2 className="
              mt-3
              text-3xl sm:text-4xl lg:text-5xl xl:text-6xl
              font-bold
              leading-tight
            ">
              Desarrollador Web.
            </h2>

          </div>

          <div className="
            mt-7
            max-w-xl
            space-y-3
            text-base sm:text-lg
            leading-relaxed
            text-gray-400
          ">

            <p>
              Apasionado por la tecnología, el diseño
              y la creación de experiencias digitales.
            </p>

            <p>
              Abierto a aprender nuevas tecnologías
              y lenguajes para seguir creciendo.
            </p>

          </div>

          {/* BOTÓN */}
          <div className="mt-9">

            <a
              href="/Portfolio"
              className="
                group
                inline-flex
                items-center justify-center
                gap-2
                min-h-12
                px-7
                rounded-full
                bg-violet-600
                text-white
                text-sm sm:text-base
                font-semibold
                shadow-lg shadow-violet-600/20
                transition-all duration-300
                hover:bg-violet-500
                hover:shadow-violet-500/40
                hover:-translate-y-1
                focus-visible:outline-none
                focus-visible:ring-2
                focus-visible:ring-violet-400
                focus-visible:ring-offset-2
                focus-visible:ring-offset-[#1D182B]
              "
            >
              Explorar mi trabajo

              <span className="
                transition-transform duration-300
                group-hover:translate-x-1
              ">
                →
              </span>

            </a>

          </div>

        </section>


        {/* COLUMNA DERECHA */}
        <section className="
          w-full
          flex justify-center items-center
          mt-4 md:mt-0
        ">

          <div className="
            relative
            w-[230px] h-[280px]
            sm:w-[280px] sm:h-[340px]
            md:w-full md:max-w-[340px]
            lg:max-w-[390px]
            aspect-[4/5]
          ">

            {/* DECORACIÓN */}
            <div className="
              absolute inset-0
              translate-x-4 translate-y-4
              rounded-[2rem]
              border border-violet-500/40
            "/>

            <div className="
              relative
              w-full h-full
              overflow-hidden
              rounded-[2rem]
              border border-white/10
              bg-[#1D182B]
              shadow-2xl shadow-violet-950/40
              rotate-2
              hover:rotate-0
              transition-transform duration-500
            ">

              <Image
  src="/PerfilPhoto.jpeg"
  alt="Fotografía de perfil de Ramón García"
  fill
  priority
  sizes="(max-width: 640px) 230px, (max-width: 768px) 280px, (max-width: 1200px) 340px, 390px"
  className="object-cover object-center"
/>

            </div>

          </div>

        </section>

      </main>

    </header>
  );
}
