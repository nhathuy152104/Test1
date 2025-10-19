import React, { useState, useEffect } from "react";
import { Tabs, message, Card } from "antd";
import BookManagement from "./BookManagement.jsx";
import InventoryManagement from "./InventoryManagement.jsx";
import useAllBooks from "../../../hooks/useAllBooks.js";
import useAllGenres from "../../../hooks/useAllGenres.js";

const { TabPane } = Tabs;

function BookInventoryPage() {
    const [messageApi, contextHolder] = message.useMessage();
    const [books, setBooks] = useState([]);
    const [genres, setGenres] = useState([]);

    const { allBooks, loading: loadingBook } = useAllBooks(messageApi);
    useEffect(() => {
        if (!loadingBook && allBooks) {
            setBooks(allBooks);
        }
    }, [allBooks, loadingBook]);

    const { allGenres, loading: loadingGenre } = useAllGenres(messageApi);
    useEffect(() => {
        if (!loadingGenre && allGenres) {
            setGenres(allGenres);
        }
    }, [allGenres, loadingGenre]);

    return (
        <div style={{ padding: 24 }}>
            {contextHolder}

            <Card
                title={
                    <span style={{
                        fontSize: 30,
                        fontStyle: "italic",
                        padding: "20px",
                        borderRadius: "30px"
                    }}
                    >
                        Kho sách
                    </span>
                }
                headStyle={{
                    backgroundColor: "rgba(63, 29, 255, 0.8)",
                    color: "#fff",
                    borderRadius: "10px 10px 0 0",
                    padding: "10px"
                }}
                style={{ background: "rgba(0, 0, 0, 0.01)" }}
            >
                <Tabs defaultActiveKey="books">
                    <TabPane
                        tab={<span style={{ fontSize: 16, fontWeight: "bold" }}>Quản lý sách</span>}
                        key="books"
                    >
                        <BookManagement
                            books={books}
                            setBooks={setBooks}
                            messageApi={messageApi}
                            genres={genres}
                            loading={loadingBook || loadingGenre}
                        />
                    </TabPane>

                    <TabPane
                        tab={<span style={{ fontSize: 16, fontWeight: "bold" }}>Quản lý kho</span>}
                        key="inventory"
                    >
                        <InventoryManagement
                            books={books}
                            setBooks={setBooks}
                            messageApi={messageApi}
                        />
                    </TabPane>
                </Tabs>
            </Card>
        </div>
    );
}

export default BookInventoryPage;
