import wrappercls from './WrapperCard.module.scss'

const WrapperCard = ({children}) => {
  return (
    <div className={wrappercls.cards}>
        {children}
    </div>
  )
}

export default WrapperCard