import MainLayout from '@/components/layouts/MainLayout';
import { Button } from '@/components/ui/button';

export default function Landing() {
    return (
        <MainLayout>
            <section className="bg-gradient-to-b from-blue-50 to-white py-20 text-center">
                <h1 className="mb-4 text-4xl font-bold">
                    Selamat Datang di Sistem Booking Kami
                </h1>
                <p className="mx-auto mb-6 max-w-xl text-gray-600">
                    Pesan tempat favoritmu dengan mudah, cepat, dan nyaman
                    langsung dari aplikasi ini.
                </p>
                <Button size="lg" className="px-8">
                    Mulai Booking
                </Button>
            </section>

            <section className="grid gap-6 px-8 py-16 md:grid-cols-3">
                <div className="rounded-xl bg-white p-6 shadow">
                    <h3 className="mb-2 font-semibold">Mudah Digunakan</h3>
                    <p className="text-sm text-gray-500">
                        Antarmuka sederhana untuk memesan tempat hanya dalam
                        beberapa klik.
                    </p>
                </div>
                <div className="rounded-xl bg-white p-6 shadow">
                    <h3 className="mb-2 font-semibold">Cepat & Aman</h3>
                    <p className="text-sm text-gray-500">
                        Transaksi diproses dengan sistem keamanan terbaik.
                    </p>
                </div>
                <div className="rounded-xl bg-white p-6 shadow">
                    <h3 className="mb-2 font-semibold">Terpercaya</h3>
                    <p className="text-sm text-gray-500">
                        Digunakan oleh banyak pelanggan setiap harinya.
                    </p>
                </div>
            </section>
        </MainLayout>
    );
}
