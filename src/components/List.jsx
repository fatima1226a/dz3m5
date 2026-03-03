import data from '../data/data.json'
import Card from './Card/Card';
import WrapperCard from './WrapperCard/WrapperCard';

const List = () => {
    const {items} = data
    const images = ['https://assets.products-live.ao.com/Images/a8e61313-f1fa-4b80-a848-139fa490baa2/1280x1280/Samsung_S23FE_Cream_01a.jpg', 
        'https://login.kg/image/cache/webp/catalog/new/Notebook/Apple/MacBook%20Air%2015%202023/4-500x400.webp',
        'https://www.gadget.kg/upload/catalog/63/item_6285/7794428f9267f2a62fcfeaf036a8de22.jpg',
        'https://asiastore.kg/image/cache/catalog/sony/wh-1000xm5/wh-1000xm5-black-1200x1200.jpeg',
        'https://login.kg/image/cache/catalog/new/Aksessuary/Apple/Chasy/Watch%209/1-1200x800.jpg',
        'https://www.myphone.kg/cache/files/22183.png_w800_h800_resize.png?t=1769985935'
      
      ]
    

  return (
    <div>
        <WrapperCard>
            {items.map((item) => ( 
              <Card 
                key={item.id}
                id={item.id}
                images={images}
                name={item.name}

              />
            ))
            }
        </WrapperCard>
    </div>
  )
}

export default List