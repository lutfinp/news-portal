const isNews = (news) => {
    return news.map((data, i) => {
        return (
            <div key={i} className="shadow-md m-2 w-full lg:w-96 bg-slate-50 rounded-md flex flex-col">
                <img
                    src="https://img.daisyui.com/images/stock/photo-1606107557195-0e29a4b5b4aa.webp"
                    alt="shoes"
                    className="rounded-md"
                />
                <div className="p-4 flex-col flex flex-1 gap-3">
                    <p className="font-bold text-xl">{data.title}</p>
                    <p>{data.description}</p>
                    <div className="flex gap-2 flex-wrap justify-end mt-auto">
                        <div className="border-gray-500 border text-white bg-slate-700 rounded-md py-1 px-3 text-sm">
                            {data.category}
                        </div>
                        <div className="border-gray-500 border rounded-md py-1 px-3 text-sm">
                            {data.author}
                        </div>
                    </div>
                </div>
            </div>
        );
    });
};

const noNews = () => {
    return <div>Saat ini tidak ada berita tersedia</div>;
};

const NewsLists = ({ news }) => {
    return !news ? noNews() : isNews(news);
};

export default NewsLists;
