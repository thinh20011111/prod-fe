import ArrowDropDownIcon from '@mui/icons-material/ArrowDropDown';
import { Grid, Menu, Tab, Tabs, Typography } from '@mui/material';
import { createStyles, CSSProperties, makeStyles } from '@mui/styles';
import React from 'react';
import TabsMore from 'src/components/Tabs/TabsMore';
import { buttonColor, lineClamp } from 'src/constants/styles';
const useStyles = makeStyles((theme: any) =>
  createStyles({
    root: {
      display: 'flex',
      marginTop: '8px',
      marginBottom: '20px',
      justifyContent: 'center'
    },
    title: {
      color: '#555',
      fontSize: '30px !important',
      fontWeight: '500 !important',
      padding: '30px 0'
    },
    headerProduct: {
      background: '#fff',
      margin: '5px 2px'
    },
    itemTab: {
      ...lineClamp(1)
    } as CSSProperties,
    typographyMenu: {
      maxWidth: '230px',
      overflow: 'hidden',
      whiteSpace: 'nowrap',
      textOverflow: 'ellipsis',
      padding: '10px',
      cursor: 'pointer'
    },
    menuItem: {
      padding: '12px 6px !important'
    }
  })
);

export default function Index() {
  const classes = useStyles();
  const [isLoading, setIsLoading] = React.useState(false);

  const [data, setData] = React.useState([
    {
      id: 111,
      title:
        'Áo sơ mi nam nữ tay ngắn nhung tăm kiểu dáng form rộng DAVUBA SM015'
    },
    {
      id: 2,
      title:
        'Tee basic ss1 CREWZ áo thun tay lỡ unisex Local Brand - AO_THUN_DVR (V427)'
    },
    {
      id: 32,
      title: 'Áo Polo Local Brand Karants Signature Polo Shirt Premium - KR04'
    },
    {
      id: 4,
      title:
        'Áo phông oversize Raglan, Áo thun phối tay form rộng nam nữ, Local Brand by Nice Clothes'
    },
    {
      id: 5,
      title:
        'Áo sơ mi nữ dài tay form rộng ulzzang kiểu hàn basic màu trắng, xanh, nâu, vàng, tím dễ phối đồ'
    },
    {
      id: 63,
      title:
        'Áo sơ mi trắng nữ dài tay cotton lạnh Hàn công sở đi học đi làm không nhăn mát mịn'
    },
    {
      id: 72,
      title:
        'Áo Sơ Mi Nữ Form Rộng Ngắn Tay Trắng Và Đen Chất Cotton Lụa Hàn Unisex Đi Học, Đi Làm, Văn Phòng, Công sở Cực Xinh 556'
    },
    { id: 8, title: 'Bông tẩy trang 222 miếng Lameila BTT222' },
    {
      id: 9,
      title:
        'Khẩu Trang 5D THÁI LAN,5D MASK CAREION Kháng Khuẩn,nhiều Màu Lạ Siêu Đẹp'
    },
    { id: 10, title: 'Hộp 50 Khẩu trang 3D công nghệ dập Nhật Bản hộp 50 cái' },
    { id: 11, title: 'Hộp 50 Khẩu trang 3D công nghệ dập Nhật Bản hộp 50 cái' },
    {
      id: 12,
      title: 'Áo Sơ Mi Nam Nữ Unisex Godmother Premium Oxford Shirt Logo'
    }
  ]);

  const [dataSelected, setDataSelected] = React.useState([...data.slice(0, 6)]);
  const [value, setValue] = React.useState<any>(dataSelected[0].id);

  const handleChangeTabs = (event: React.SyntheticEvent, newValue: string) => {
    if (newValue !== 'more') {
      setValue(newValue);
    }
  };

  const handleClickMenu = value => {
    setValue(value.id);
    if (!dataSelected.find(item => item.id === value.id)) {
      const _dataSelected = [value, ...dataSelected.slice(0, 5)];
      setDataSelected(_dataSelected);
    }
    handleClose();
  };

  const [anchorEl, setAnchorEl] = React.useState<null | HTMLElement>(null);
  const open = Boolean(anchorEl);
  const handleClick = (event: React.MouseEvent<HTMLElement>) => {
    setAnchorEl(event.currentTarget);
  };
  const handleClose = () => {
    setAnchorEl(null);
  };
  return (
    <Grid container className={classes.root}>
      <Grid item xl={9}>
        <Typography textAlign={'center'} className={classes.title}>
          Tìm kiếm hàng đầu
        </Typography>
        <TabsMore
          data={data}
          dataSelected={dataSelected}
          handleChangeTabs={handleChangeTabs}
          value={value}
          handleClickMenu={handleClickMenu}
          anchorEl={anchorEl}
          setAnchorEl={setAnchorEl}
          handleClick={handleClick}
          handleClose={handleClose}
        />
      </Grid>
    </Grid>
  );
}
