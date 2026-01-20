export function Footer() {
    return (
        <footer className="bg-slate-950 border-t border-slate-800 pt-16 pb-8">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-12 text-right">
                    <div className="col-span-1 md:col-span-1">
                        <div className="flex items-center gap-2 mb-4">
                            <div className="w-8 h-8 rounded bg-gradient-to-br from-orange-500 to-amber-500 flex items-center justify-center text-white font-bold text-xl">
                                D
                            </div>
                            <span className="font-bold text-2xl tracking-tighter text-white">
                                Drop<span className="text-orange-500">Start</span>
                            </span>
                        </div>
                        <p className="text-slate-400 text-sm leading-relaxed">
                            החנות המובילה למוצרי איכות במחירים ללא תחרות. אנו מתחייבים לשירות הטוב ביותר ולמשלוח מהיר.
                        </p>
                    </div>

                    <div>
                        <h3 className="text-white font-bold mb-4">ניווט מהיר</h3>
                        <ul className="space-y-2 text-sm text-slate-400">
                            <li><a href="#" className="hover:text-orange-500 transition-colors">עמוד הבית</a></li>
                            <li><a href="#" className="hover:text-orange-500 transition-colors">הסיפור שלנו</a></li>
                            <li><a href="#" className="hover:text-orange-500 transition-colors">שאלות ותשובות</a></li>
                            <li><a href="#" className="hover:text-orange-500 transition-colors">יצירת קשר</a></li>
                        </ul>
                    </div>

                    <div>
                        <h3 className="text-white font-bold mb-4">קטגוריות</h3>
                        <ul className="space-y-2 text-sm text-slate-400">
                            <li><a href="#" className="hover:text-orange-500 transition-colors">אלקטרוניקה</a></li>
                            <li><a href="#" className="hover:text-orange-500 transition-colors">אופנה</a></li>
                            <li><a href="#" className="hover:text-orange-500 transition-colors">בית וגן</a></li>
                            <li><a href="#" className="hover:text-orange-500 transition-colors">מבצעים חמים</a></li>
                        </ul>
                    </div>

                    <div>
                        <h3 className="text-white font-bold mb-4">הירשם לניוזלטר</h3>
                        <p className="text-slate-400 text-xs mb-4">קבל עדכונים על מבצעים בלעדיים ישירות למייל.</p>
                        <form className="flex gap-2">
                            <input
                                type="email"
                                placeholder="כתובת אימייל"
                                className="bg-slate-900 border border-slate-700 text-white text-sm rounded px-3 py-2 w-full focus:outline-none focus:border-orange-500"
                            />
                            <button className="bg-orange-600 hover:bg-orange-500 text-white px-4 py-2 rounded text-sm font-bold transition-colors">
                                שלח
                            </button>
                        </form>
                    </div>
                </div>

                <div className="mt-16 pt-8 border-t border-slate-800 text-center text-slate-500 text-xs">
                    <p>© 2026 DropStart. כל הזכויות שמורות.</p>
                </div>
            </div>
        </footer>
    );
}
