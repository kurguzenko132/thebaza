import './header.scss'

function Header() {


    return (
        <header className='header'>
            <div className="header__logo">THE BAZA</div>
            <ul className="header__list">
                <li className="header__item">О бренде</li>
                <li className="header__item">Услуги</li>
                <li className="header__item">Косметика</li>
                <li className="header__item">Мастера</li>
                <li className="header__item">Портфолио</li>
                <li className="header__item">Обучение</li>
                <li className="header__item">Контакты</li>
            </ul>
        </header>
    )
}

export default Header