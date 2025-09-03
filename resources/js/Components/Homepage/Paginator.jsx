import { Link } from "@inertiajs/react";

const Paginator = ({ meta }) => {
    const prev = meta.links[0].url;
    const next = meta.links[meta.links.length - 1].url;
    const current = meta.current_page;

    return (
        <div className="flex border rounded-md bg-slate-50 mb-2 font-bold text-sm">
            {prev && (
                <Link
                    href={prev}
                    className="px-4 py-2 border-r hover:bg-[#e8e4e4] active:bg-[#f0ecec]"
                >
                    «
                </Link>
            )}

            <Link className="px-4 py-2 border-r hover:bg-[#e8e4e4] active:bg-[#f0ecec]">
                {current}
            </Link>

            {next && (
                <Link
                    href={next}
                    className="px-4 py-2 hover:bg-[#e8e4e4] active:bg-[#f0ecec]"
                >
                    »
                </Link>
            )}
        </div>
    );
};

export default Paginator;
