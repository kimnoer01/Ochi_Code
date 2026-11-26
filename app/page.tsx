import { ArrowRight, Code2, Gamepad2, LockKeyhole, Moon, Trophy } from 'lucide-react';

const classes = [
  { title: 'Pemula', desc: 'Fondasi dan konsep dasar', free: true, color: 'emerald' },
  { title: 'Menengah', desc: 'Bangun aplikasi nyata', free: false, color: 'violet' },
  { title: 'Lanjutan', desc: 'Arsitektur dan performa', free: false, color: 'sky' },
  { title: 'Expert', desc: 'Skalabilitas dan praktik pro', free: false, color: 'amber' },
];

export default function Home() {
  return (
    <main className="min-h-screen">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-5 py-5">
        <div className="flex items-center gap-2 text-xl font-black"><div className="grid size-9 place-items-center rounded-xl bg-indigo-600 text-white"><Code2 size={20}/></div>Ochi <span className="text-indigo-600">Code</span></div>
        <div className="hidden items-center gap-7 text-sm font-semibold md:flex"><a href="#kelas">Kelas</a><a href="#game">Game</a><a href="#peringkat">Peringkat</a></div>
        <button className="flex items-center gap-2 rounded-full bg-slate-900 px-4 py-2 text-sm font-bold text-white dark:bg-white dark:text-slate-900"><Moon size={16}/> Masuk</button>
      </nav>

      <section className="mx-auto grid max-w-7xl items-center gap-12 px-5 py-16 md:grid-cols-2 md:py-24">
        <div>
          <div className="mb-5 inline-flex rounded-full bg-indigo-100 px-4 py-2 text-xs font-bold text-indigo-700">BELAJAR SAMBIL MEMBUAT</div>
          <h1 className="text-5xl font-black leading-[1.05] md:text-7xl">Koding jadi <span className="text-indigo-600">mudah</span> dan menyenangkan.</h1>
          <p className="mt-6 max-w-xl text-lg leading-8 text-slate-600">Mulai dari nol, latihan dengan simulator langsung, dan naikkan peringkatmu sambil membangun proyek nyata.</p>
          <div className="mt-8 flex flex-wrap gap-3"><button className="flex items-center gap-2 rounded-xl bg-indigo-600 px-6 py-3.5 font-bold text-white shadow-lg shadow-indigo-200">Mulai Belajar <ArrowRight size={18}/></button><button className="rounded-xl border border-slate-200 px-6 py-3.5 font-bold">Lihat Kelas</button></div>
        </div>
        <div className="relative rounded-3xl border border-slate-200 bg-slate-900 p-3 shadow-2xl">
          <div className="mb-3 flex gap-2 px-2"><i className="size-3 rounded-full bg-red-400"/><i className="size-3 rounded-full bg-amber-400"/><i className="size-3 rounded-full bg-emerald-400"/></div>
          <pre className="overflow-hidden rounded-2xl bg-slate-950 p-6 text-sm leading-7 text-slate-300"><span className="text-pink-400">function</span> <span className="text-sky-300">hello</span>() {'{'}<br/>  <span className="text-pink-400">return</span> <span className="text-emerald-300">&quot;Halo, dunia!&quot;</span>; <br/>{'}'}<br/><br/><span className="text-slate-500">// Selamat belajar di Ochi Code</span></pre>
        </div>
      </section>

      <section id="kelas" className="mx-auto max-w-7xl px-5 py-16">
        <div className="mb-8 flex items-end justify-between"><div><p className="font-bold text-indigo-600">PILIH LEVELMU</p><h2 className="mt-2 text-3xl font-black">Kelas Pembelajaran</h2></div><p className="hidden text-sm text-slate-500 md:block">Rp5.000 / kategori</p></div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {classes.map((item) => <article key={item.title} className="rounded-2xl border border-slate-200 bg-white p-5 transition hover:-translate-y-1 hover:shadow-xl dark:border-slate-800 dark:bg-slate-900">
            <div className="mb-5 flex items-center justify-between"><div className="grid size-11 place-items-center rounded-xl bg-indigo-100 text-indigo-700"><Code2 size={22}/></div>{!item.free && <LockKeyhole className="text-slate-400" size={18}/>}</div>
            <h3 className="text-xl font-black">{item.title}</h3><p className="mt-2 text-sm text-slate-500">{item.desc}</p>
            <button className="mt-6 w-full rounded-xl bg-slate-100 py-3 text-sm font-bold dark:bg-slate-800">{item.free ? 'Mulai Gratis' : 'Rp5.000 / kategori'}</button>
          </article>)}
        </div>
      </section>

      <section id="game" className="mx-auto grid max-w-7xl gap-5 px-5 py-16 md:grid-cols-2">
        <div className="rounded-3xl bg-violet-600 p-8 text-white"><Gamepad2/><h2 className="mt-5 text-3xl font-black">Game Coding</h2><p className="mt-3 text-violet-100">Selesaikan tantangan dalam waktu terbatas dan kumpulkan XP.</p></div>
        <div id="peringkat" className="rounded-3xl border border-slate-200 p-8 dark:border-slate-800"><Trophy className="text-amber-500"/><h2 className="mt-5 text-3xl font-black">Papan Peringkat</h2><p className="mt-3 text-slate-500">Bersaing secara sehat dengan pelajar dari seluruh Indonesia.</p></div>
      </section>
    </main>
  );
}
