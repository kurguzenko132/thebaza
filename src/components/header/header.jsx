import './header.scss'

function Header() {


    return (
        <header>
            <div className="header__logo">THE BAZA</div>
            <ul className="header__list">
                <li className="hqader__item">О бренде</li>
                <li className="hqader__item">Услуги</li>
                <li className="hqader__item">Косметика</li>
                <li className="hqader__item">Мастера</li>
                <li className="hqader__item">Портфолио</li>
                <li className="hqader__item">Обучение</li>
                <li className="hqader__item">Контакты</li>
            </ul>
        </header>
    )
}

export default Header