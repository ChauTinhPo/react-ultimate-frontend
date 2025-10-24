import { useEffect, useState } from "react";

import { getBookAPI } from "../services/api.service";
import CreateBookControl from "../components/book/create.book.control";
import BookTable from "../components/book/booktable";
import CreateBookUncontrol from "../components/book/create.book.uncontrol";
const BookPage = () => {
    const [dataBooks, setDataBooks] = useState([]);
    const [current, setCurrent] = useState(1);
    const [pageSize, setPageSize] = useState(10);
    const [total, setTotal] = useState(0);

    useEffect(() => {
        loadBook();
    }, [current, pageSize]);
    const loadBook = async () => {
        const res = await getBookAPI(current, pageSize);
        if (res.data) {
            setDataBooks(res.data.result);
            setCurrent(res.data.meta.current);
            setPageSize(res.data.meta.pageSize);
            setTotal(res.data.meta.total);
        }
    };

    return (
        <>
            <div style={{ padding: "20px", backgroundColor: "#f0f2f5" }}>
                <CreateBookUncontrol loadBook={loadBook} />
                <BookTable
                    dataBooks={dataBooks}
                    loadBook={loadBook}
                    current={current}
                    pageSize={pageSize}
                    total={total}
                    setCurrent={setCurrent}
                    setPageSize={setPageSize}
                    setTotal={setTotal}
                    setDataBooks={setDataBooks}
                />
            </div>
        </>
    );
};

export default BookPage;