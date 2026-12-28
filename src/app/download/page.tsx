import Link from "next/link";

const APK_URL = "https://expo.dev/artifacts/eas/vAif5KQoEMHncReia1Y_y_9ApfN1RfWX0mwns00eBIA.apk";

export default function DownloadPage() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-[#DFF3FF] via-[#BFE7FF] to-[#EAF7FF] text-[#0A2342] flex items-center justify-center px-5 py-10">
      <div className="bg-white rounded-3xl shadow p-8 w-full max-w-lg text-center">
        <img src="/logo.webp" alt="Omorisco Logo" className="w-24 h-24 rounded-3xl object-cover bg-white mx-auto shadow" />
        <h1 className="text-3xl font-black mt-5">Omorisco <span className="text-orange-500">Android App</span></h1>
        <p className="text-gray-600 mt-3 leading-7">Book haulage, get a quote, track your shipment and chat with Omorisco from your Android phone.</p>
        <a href={APK_URL} className="block bg-green-600 text-white font-bold px-6 py-4 rounded-full mt-6">Download Android App</a>
        <p className="text-sm text-gray-500 mt-4 leading-6">After download, open the file and tap Install. If Android asks, allow install from your browser. This is the official Omorisco app while Google Play listing is being prepared.</p>
        <Link href="/" className="inline-block mt-6 font-bold">Home</Link>
      </div>
    </main>
  );
}
