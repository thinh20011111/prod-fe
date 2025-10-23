import {
  Box,
  Chip,
  PaginationItem,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  TextField,
  Theme,
  Tooltip,
  Typography
} from '@mui/material';
import { makeStyles } from '@mui/styles';
import _ from 'lodash';
import React, { RefObject, useEffect, useRef, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import {
  deleteBranDetailApi,
  getListSellerBrandApi
} from 'src/apis/socialMarketplace.api';
import noProduct from 'src/assets/images/marketPlace/box.png';
import ButtonInherit from 'src/components/Button/ButtonInherit';
import IconButtonOptions from 'src/components/Button/IconButtonOption';
import PipelineButton from 'src/components/Button/PipelineButton';
import DialogDeleteBrand from 'src/components/Dialog/DialogConfirmDelete';
import SocialPagination from 'src/components/Pagination/SocialPagination';
import { WebkitScrollbarRGB, buttonColor } from 'src/constants/styles';
import LoadingTable from 'src/pages/Marketplaces/MarketComponents/LoadingTable';
import { notiSharePost } from 'src/store/action/socialPostAction';
import DialogCreateUpdateBrand from './DialogCreateUpdateBrand';
import moment from 'moment';

interface ManageBrandProps {}

const useStyles = makeStyles((theme: Theme) => ({
  containerManageBrand: {
    width: '100%',
    minHeight: '100vh',
    padding: '20px',
    background: theme.palette.background.primary,
    borderRadius: '10px'
  },
  headerContainer: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    margin: '10px 0'
  },
  tableContainer: {
    marginTop: 16,
    // maxHeight: 650,
    overflow: 'auto',
    border: '1px solid #ccc',
    borderRadius: '8px',
    ...WebkitScrollbarRGB({ borderRadiusTrack: '100px' })
  },
  paddingCell: {
    padding: '10px !important'
  },
  noProduct: {
    height: '500px',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '10px',
    '& img': {
      width: '120px'
    }
  },
  buttonFilterStatus: {},
  textCategory: {
    fontSize: '14px !important',
    marginBottom: '5px !important',
    width: 'fit-content',
    maxWidth: '600px',
    overflow: 'hidden',
    display: '-webkit-box',
    WebkitLineClamp: '1',
    WebkitBoxOrient: 'vertical',
  }
}));

const pipeLineData = [
  {
    id: 'all',
    text: 'Tất cả',
    color: '#7165E0'
  },
  {
    id: 'approved',
    text: 'Đã phê duyệt',
    color: 'green'
  },
  {
    id: 'pending',
    text: 'Đang chờ',
    color: 'orange'
  },
  {
    id: 'rejected',
    text: 'Từ chối',
    color: 'red'
  }
];

const ManageBrand: React.FC<ManageBrandProps> = ({}) => {
  const classes = useStyles();
  const dispatch = useDispatch();

  const page =
    useSelector((state: any) => state?.productReducer.productOwner) || {};
  const pageId = page?.id;

  const [openDialogCUBrand, setOpenDialogCUBrand] = useState<boolean>(false);
  const [openDialogDeleteBrand, setOpenDialogDeleteBrand] =
    useState<boolean>(false);
  const [brandList, setBrandList] = useState<any>(null);
  const [totalBrandList, setTotalBrandList] = useState<number>(0);
  const [loadingTable, setLoadingTable] = useState(false);
  const [loadingDeleteBrand, setLoadingDeleteBrand] = useState(false);
  const [brandSelected, setBrandSelected] = useState<any>(null);
  const [paramsGetBrands, setParamsGetBrands] = useState({
    page_id: pageId,
    limit: 5,
    offset: 0
  });
  const [nameBrandSearch, setNameBrandSearch] = useState('');
  const [filterStatusBrand, setFilterStatusBrand] = useState({ status: 'all' });
  const scrollRef: RefObject<HTMLDivElement> = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!!pageId) {
      getListSellerBrand();
    }
  }, [pageId, paramsGetBrands, filterStatusBrand]);

  const listActionButtonMore = brandStatus => [
    {
      id: 'update',
      label: `${brandStatus === 'approved' ? 'Chi tiết' : 'Cập nhật'}`,
      icon: 'fa-light fa-pen',
      action: () => {
        setOpenDialogCUBrand(true);
      }
    },
    {
      id: 'delete',
      label: 'Xóa',
      icon: 'fa-light fa-trash',
      action: () => {
        setOpenDialogDeleteBrand(true);
      },
      hidden: brandStatus === 'approved'
    }
  ];

  const getListSellerBrand = async () => {
    const params = {
      q: nameBrandSearch || null,
      ...paramsGetBrands,
      status:
        filterStatusBrand.status === 'all' ? null : filterStatusBrand.status
    };

    try {
      setLoadingTable(true);
      const res: any = await getListSellerBrandApi(pageId, params);

      if (res?.status === 200) {
        setBrandList(res.data?.data);
        setTotalBrandList(res.data?.meta?.total);
      }
    } catch (error) {
      console.log('🚀 - error:', error);
    } finally {
      setLoadingTable(false);
    }
  };

  const onKeyDownNameBrand = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      setParamsGetBrands(prev => ({
        ...prev,
        q: nameBrandSearch.trim() || null,
        limit: 5,
        offset: 0,
        status:
          filterStatusBrand.status === 'all' ? null : filterStatusBrand.status
      }));
    }
  };

  const handleChangeRowsPerPage = (e: any) => {
    setParamsGetBrands(prev => ({
      ...prev,
      limit: parseInt(e.target.value, 10),
      offset: 0,
      q: nameBrandSearch.trim() || null
    }));

    scrollRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleChangePage = (e, value) => {
    setParamsGetBrands(prev => ({
      ...prev,
      offset: (parseInt(value) - 1) * prev.limit,
      q: nameBrandSearch.trim() || null
    }));

    scrollRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleClickPipeline = value => {
    setFilterStatusBrand({ status: value?.id });
  };

  const handleDeleteBrand = async () => {
    let noti;

    try {
      setLoadingDeleteBrand(true);
      const res = await deleteBranDetailApi(pageId, brandSelected?.id);
      if (res.status === 200) {
        setBrandList(prev =>
          prev.filter(item => item.id !== brandSelected?.id)
        );
        setTotalBrandList(prev => prev - 1);
        setOpenDialogDeleteBrand(false);
      }
      noti = {
        code: 200,
        msg: 'Xoá thương hiệu thành công.'
      };
    } catch (error: any) {
      noti = {
        code: 400,
        msg:
          error?.response?.error?.data || 'Có lỗi xảy ra vui lòng thử lại sau.'
      };
    } finally {
      setLoadingDeleteBrand(false);
      dispatch(notiSharePost(noti));
    }
  };

  const renderMetaChip = (brand, type) => {
    if (!brand || !brand.status) return '';

    const isGetLabel = type === 'label';

    if (brand.status === 'pending') return isGetLabel ? 'Đang chờ' : 'warning';
    if (brand.status === 'approved') return isGetLabel ? 'Đã duyệt' : 'success';
    if (brand.status === 'rejected') return isGetLabel ? 'Từ chối' : 'error';

    return 'default';
  };

  const renderTextsProductCate = (brand): JSX.Element[] => {
    const _brand = { ...brand };

    const productCategories = _brand?.product_categories ?? {};
    let textList: JSX.Element[] = [];

    for (let i = 0; i < productCategories.length; i++) {
      const element = productCategories[i];
      const { parent_tree, ...rest } = element;

      const parentTree = [...parent_tree, rest];

      let text: string = parentTree?.map(item => item.text).join(' > ');

      textList?.push(
        <Tooltip title={text} key={`${i}${text}`}>
          <Typography className={classes.textCategory}>{text}</Typography>
        </Tooltip>
      );
    }

    return textList;
  };

  return (
    <>
      <Box p="16px 10px" ref={scrollRef}>
        <Typography fontSize={28} fontWeight={600}>
          Quản lý thương hiệu
        </Typography>
      </Box>

      <Box className={classes.containerManageBrand}>
        <Box className={classes.buttonFilterStatus}>
          <PipelineButton
            dataItems={pipeLineData}
            initialValue={[filterStatusBrand?.status]}
            onChange={value => handleClickPipeline(value)}
            loading={loadingTable}
            styleRoot={{ padding: '10px 0' }}
          />
        </Box>

        <Box className={classes.headerContainer}>
          <TextField
            name="name_brand"
            placeholder="Nhập tên thương hiệu"
            onChange={e => setNameBrandSearch(e.target.value)}
            onKeyDown={onKeyDownNameBrand}
            size="small"
            sx={{ width: '350px' }}
          />

          <ButtonInherit
            label="Thêm thương hiệu"
            icon={
              <i style={{ fontSize: 16 }} className="fa-regular fa-plus"></i>
            }
            action={() => {
              setBrandSelected(null);
              setOpenDialogCUBrand(true);
            }}
            color={buttonColor.backgroundColor}
            style={{
              height: 'auto',
              width: 'fit-content'
            }}
          />
        </Box>

        <TableContainer className={classes.tableContainer}>
          <Table aria-label="collapsible table" stickyHeader>
            <TableHead>
              <TableRow>
                <TableCell align="center" className={classes.paddingCell}>
                  Tên thương hiệu
                </TableCell>
                <TableCell align="center" className={classes.paddingCell}>
                  Ngành hàng
                </TableCell>
                <TableCell align="center" className={classes.paddingCell}>
                  Ngày đăng ký
                </TableCell>
                <TableCell align="center" className={classes.paddingCell}>
                  Trạng thái
                </TableCell>
                <TableCell align="center" className={classes.paddingCell}>
                  Thao tác
                </TableCell>
              </TableRow>
            </TableHead>

            {loadingTable ? (
              Array.from(Array(8).keys()).map((el, idx) => (
                <TableRow key={idx}>
                  <TableCell colSpan={12}>
                    <LoadingTable />
                  </TableCell>
                </TableRow>
              ))
            ) : brandList?.length > 0 ? (
              <TableBody>
                {brandList.map(brand => {
                  return (
                    <TableRow key={brand?.id}>
                      <TableCell align="center" sx={{ maxWidth: '300px' }}>
                        {_.capitalize(brand?.name)}
                      </TableCell>
                      <TableCell>
                        <Box maxHeight="200px" overflow="auto">
                          {renderTextsProductCate(brand)}
                        </Box>
                      </TableCell>
                      <TableCell align="center">
                        {moment(brand?.created_at).format('DD/MM/YYYY')}
                      </TableCell>
                      <TableCell align="center">
                        <Chip
                          sx={{ minWidth: '120px' }}
                          variant="outlined"
                          label={renderMetaChip(brand, 'label')}
                          color={renderMetaChip(brand, 'color')}
                        />
                      </TableCell>
                      <TableCell align="center">
                        <IconButtonOptions
                          action={() => setBrandSelected(brand)}
                          icon={
                            <i
                              style={{
                                fontSize: '16px',
                                fontWeight: '500'
                              }}
                              className="fa-solid fa-ellipsis"
                            ></i>
                          }
                          openPopup={true}
                          options={[listActionButtonMore(brand?.status)]}
                        />
                      </TableCell>
                    </TableRow>
                  );
                })}
              </TableBody>
            ) : (
              <TableRow>
                <TableCell colSpan={12}>
                  <Box className={classes.noProduct}>
                    <img src={noProduct} alt="noProduct" />
                    <Typography sx={{ fontSize: '14px', color: '#ccc' }}>
                      Bạn chưa đăng ký thương hiệu nào!
                    </Typography>
                  </Box>
                </TableCell>
              </TableRow>
            )}
          </Table>
          <SocialPagination
            count={Math.ceil((totalBrandList || 0) / paramsGetBrands.limit)}
            page={paramsGetBrands.offset / paramsGetBrands.limit + 1}
            rowsPerPage={paramsGetBrands.limit}
            onChangeRowsPerPage={handleChangeRowsPerPage}
            onChange={handleChangePage}
            renderItem={item => <PaginationItem {...item} />}
          />
        </TableContainer>
      </Box>

      {openDialogCUBrand && (
        <DialogCreateUpdateBrand
          open={openDialogCUBrand}
          handleClose={() => {
            setBrandSelected(null);
            setOpenDialogCUBrand(false);
          }}
          brandSelected={brandSelected}
          setBrandList={setBrandList}
          setTotalBrandList={setTotalBrandList}
        />
      )}

      {openDialogDeleteBrand && (
        <DialogDeleteBrand
          loading={loadingDeleteBrand}
          open={openDialogDeleteBrand}
          handleClose={() => {
            setOpenDialogDeleteBrand(false);
            setBrandSelected(null);
          }}
          action={handleDeleteBrand}
          title="Xác nhận xoá thương hiệu"
          text={
            <>
              Bạn có chắc chắn muốn xoá thương hiệu <b>{brandSelected?.name}</b>{' '}
              này không ?
            </>
          }
          labelButton="Xác nhận"
        />
      )}
    </>
  );
};

export default ManageBrand;
