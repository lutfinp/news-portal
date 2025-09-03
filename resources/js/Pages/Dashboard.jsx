import AuthenticatedLayout from "@/Layouts/AuthenticatedLayout";
import { Head } from "@inertiajs/react";

export default function Dashboard(props) {
    return (
        <AuthenticatedLayout
            auth={props.auth}
            errors={props.errors}
            header={
                <h2 className="font-semibold text-xl text-gray-800 leading-tight">
                    Berita Saya
                </h2>
            }
        >
            <Head title="Dashboard" />

            <div className="py-12">
                <div className="max-w-7xl mx-auto sm:px-6 lg:px-8">
                    <div className="p-6 bg-white border-b border-gray-200">
                        <input
                            type="text"
                            placeholder="Judul"
                            className="m-2 w-full rounded-md border-gray-300"
                        />
                        <input
                            type="text"
                            placeholder="Deskripsi"
                            className="m-2 w-full rounded-md border-gray-300"
                        />
                        <input
                            type="text"
                            placeholder="Kategori"
                            className="m-2 w-full rounded-md border-gray-300"
                        />
                        <button className="bg-[#4024c4] hover:bg-[#3c24bc] px-3 py-2 m-2 rounded-md text-white text-sm">
                            SUBMIT
                        </button>
                    </div>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
