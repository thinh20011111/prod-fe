import React from 'react';
import { Box, Grid, Skeleton } from '@mui/material';
import {
  getProductApi,
  getProductFlashSaleShopApi
} from 'src/apis/socialMarketplace.api';
import CarouselV2 from 'src/components/Carousel/CarouselV2';

interface ListProductStoreProps {
  setOpenSnackbar: any;
  setNoti: any;
  pageId: any;
  renderCardProduct: (product: any) => JSX.Element;
}

export default function ListProductStore(props: ListProductStoreProps) {
  const [numberItem, setNumberItem] = React.useState(0);

  const [listParams] = React.useState<any>([
    { type: 'shop_flash_sale', limit: 20, title: 'FLASH SALE CỦA SHOP' },
    { type: '', limit: 12, title: 'GỢI Ý CHO BẠN' },
    { type: '', limit: 6, sort_by: 'top_sales', title: 'BÁN CHẠY NHẤT' },
    { type: '', limit: 5, sort_by: 'latest', title: 'SẢN PHẨM MỚI' }
  ]);

  React.useEffect(() => {
    function handleResize() {
      if (window.innerWidth <= 600) {
        setNumberItem(2);
      } else if (window.innerWidth > 600 && window.innerWidth <= 900) {
        setNumberItem(3);
      } else if (window.innerWidth > 900 && window.innerWidth <= 1200) {
        setNumberItem(4);
      } else if (window.innerWidth > 1200) {
        setNumberItem(5);
      }
    }
    window.addEventListener('resize', handleResize);
    handleResize();
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  return (
    <Box>
      <Grid container width={'100%'}>
        {listParams.map(item => {
          const { title, type, ...param } = item;
          return (
            <ItemProductStore
              key={title}
              title={title}
              param={param}
              numberItem={numberItem}
              type={type}
              {...props}
            />
          );
        })}
      </Grid>
    </Box>
  );
}

interface ItemProps {
  title: any;
  param: any;
  numberItem: number;
  type: string;
}

const ItemProductStore = ({
  title,
  param,
  numberItem,
  pageId,
  setOpenSnackbar,
  setNoti,
  renderCardProduct,
  type
}: ListProductStoreProps & ItemProps) => {
  const [isLoading, setIsLoading] = React.useState(false);
  const [data, setData] = React.useState<any>([]);
  const renderLoading = () => (
    <>
      <Grid item container spacing={3}>
        <Grid item sm={12}>
          <Box display={'flex'} justifyContent={'space-between'}>
            <Skeleton
              variant="text"
              width={'100px'}
              sx={{ fontSize: '1rem' }}
            />
            <Skeleton
              variant="text"
              width={'100px'}
              sx={{ fontSize: '1rem' }}
            />
          </Box>
        </Grid>
        <Grid item sm={12}>
          <Grid container spacing={3} columns={60}>
            {Array.from(Array(numberItem).keys())?.map((itemEl, itemIndex) => (
              <Grid item lg={12} md={20} sm={20} xs={30} key={itemIndex}>
                <Skeleton variant="rectangular" width={'100%'} height={350} />
              </Grid>
            ))}
          </Grid>
        </Grid>
      </Grid>
    </>
  );
  const fetchListProduct = async params => {
    try {
      setIsLoading(true);
      let res;
      if (type === 'shop_flash_sale') {
        res = await getProductFlashSaleShopApi({
          ...param,
          page_id: pageId
        });
      } else {
        res = await getProductApi({
          ...param,
          ...params
        });
      }

      setData(() => res.data);
    } catch (error) {
      setNoti({
        code: 400,
        message: 'Đã có lỗi xảy ra, vui lòng thử lại'
      });
      setOpenSnackbar(true);
    } finally {
      setIsLoading(false);
    }
  };

  React.useEffect(() => {
    if (pageId) {
      fetchListProduct({
        page_id: pageId,
        status: 'activated'
      });
    }
  }, [pageId]);

  return (
    <Grid item sm={12} xs={12}>
      {isLoading
        ? renderLoading()
        : data?.length > 0 && (
            <CarouselV2
              title={title}
              data={data}
              component={renderCardProduct}
              elOfPage={numberItem}
              typeCarousel="detailProduct_market"
              styleButtonLeft={{
                top: '200px'
              }}
              styleButtonRight={{
                top: '200px'
              }}
              styleRoot={{
                minHeight: '455px',
                margin: '0px'
              }}
              itemComponentStyle={{ overflow: 'initial' }}
            />
          )}
    </Grid>
  );
};
