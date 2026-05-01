

export const CardWrapper = ({title, children}) => {
    return (
        <div className="Card">
            <h2>{title}</h2>
            <div className="card-content">
                {children}
            </div>
        </div>
    )
}