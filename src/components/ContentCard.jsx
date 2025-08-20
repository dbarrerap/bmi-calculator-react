export const ContentCard = ({children, bgColor = '#1D1E33'}) => {
    const style = {
        backgroundColor: bgColor,
        color: 'white'
    }
    return (
        <div className="card" style={style}>
            <div className="card-body text-center">
                {children}
            </div>
        </div>
    )
}