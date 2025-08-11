import style from './Header.module.css'

export default function Header(){
    return(
        <header className={style.Header}>
            <div className={style.HeaderLeft}>
                <div className={style.Hamburger}>
                    <span className={style.bar}></span>
                    <span className={style.bar}></span>
                    <span className={style.bar}></span>
                </div>
                <h1>献立を考えてくれるアプリ</h1>
            </div>
            <div className={style.HeaderRight}>
                <h2></h2>
            </div>
        </header>
    )
}