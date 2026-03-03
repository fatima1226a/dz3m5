import WrapperCard from '../WrapperCard/WrapperCard'
import cls from './Card.module.scss'
import { Button, Flex } from 'antd';

const Card = ({images, name, id}) => {
    
    const onClick = () => {
        console.log(id + " " + name);
        
    }
    const RandomImg = images[Math.floor(Math.random() * images.length)]
  return (
    <div className={cls.card}>
        <WrapperCard>
            <img src={RandomImg} alt='' className={cls.image} />
            <p className={cls.title}>{name}</p>
            <Button type="primary" onClick={onClick}>Primary Button</Button>
        </WrapperCard>
    </div>
  )
}

export default Card
