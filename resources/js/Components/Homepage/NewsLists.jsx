import { Link } from "@inertiajs/react";

const isNews = (news, fromPage) => {
    return news.map((data, i) => {
        return (
            <div
                key={i}
                className={`shadow-md m-2 w-full bg-slate-50 rounded-md flex flex-col ${
                    fromPage == "home" ? "lg:w-96" : "lg:w-[1212px]"
                }`}
            >
                {fromPage == "home" && (
                    <img
                        src="https://img.daisyui.com/images/stock/photo-1606107557195-0e29a4b5b4aa.webp"
                        alt="shoes"
                        className="rounded-md"
                    />
                )}

                <div className="p-4 flex-col flex flex-1 gap-3">
                    <p className="font-bold text-xl">{data.title}</p>
                    <p>{data.description}</p>
                    <div className="flex gap-2 flex-wrap justify-end mt-auto">
                        <div className="border-gray-500 border text-white bg-slate-700 rounded-md py-1 px-3 text-sm">
                            {data.category}
                        </div>
                        {fromPage != "home" && (
                            <>
                                <Link
                                    href={route("edit.news")}
                                    method="get"
                                    data={{ id: data.id }}
                                    as="button"
                                    className="border-gray-500 border rounded-md py-1 px-3 text-sm"
                                >
                                    Edit
                                </Link>
                                <Link
                                    href={route("destroy.news")}
                                    method="post"
                                    data={{ id: data.id }}
                                    as="button"
                                    className="border-gray-500 border rounded-md py-1 px-3 text-sm"
                                >
                                    Delete
                                </Link>
                            </>
                        )}
                        {fromPage == "home" && (
                            <div className="border-gray-500 border rounded-md py-1 px-3 text-sm">
                                {data.author}
                            </div>
                        )}
                    </div>
                </div>
            </div>
        );
    });
};

const noNews = (fromPage) => {
    return (
        <div>
            {fromPage == "home" ? (
                <p>Saat ini tidak ada berita tersedia</p>
            ) : (
                <p>Anda Belum Memiliki Berita</p>
            )}
        </div>
    );
};

const NewsLists = ({ news, fromPage }) => {
    return !news ? noNews(fromPage) : isNews(news, fromPage);
};

export default NewsLists;
