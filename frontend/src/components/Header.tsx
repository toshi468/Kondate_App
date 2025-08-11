import style from './Header.module.css'

export default function Header(){
    return(
        <header className={style.header}>
            <div className={style.HeaderLeft}>
                <div className={style.Hambargar}></div>
                <h1>献立を考えてくれるアプリ</h1>
            </div>

        </header>
    )
}