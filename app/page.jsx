export default function Page() {
  return (
    <section className="flex flex-col items-center justify-center text-center py-20 bg-black text-white">
      
      <img
        src="/images/logo.png"
        alt="Tips with T Logo"
        className="w-72 h-auto mb-8"
      />

      <h1 
        className="text-5xl mb-4"
        style={{ fontFamily: 'Rushblade', color: '#F2F2F2' }}
      >
        Tips with T
      </h1>

      <p className="text-lg max-w-xl text-gray-300">
        Speed. Discipline. Creativity. Where performance meets purpose.
      </p>

    </section>
  );
}
