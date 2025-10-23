import {
  Box,
  Breadcrumbs,
  CardMedia,
  Checkbox,
  FormHelperText,
  Grid,
  Link,
  MenuItem,
  Stack,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  TextField,
  Theme,
  Typography
} from '@mui/material';
import { makeStyles } from '@mui/styles';
import { useFormik } from 'formik';
import { debounce } from 'lodash';
import React from 'react';
import {
  createSizeChartsApi,
  getDetailSizeChartApi,
  getListSizeChartCategoryApi,
  getMeasurementsDetailAdminApi,
  updateSizeChartApi
} from 'src/apis/socialMarketplace.api';
import ButtonInherit from 'src/components/Button/ButtonInherit';
import IconButtonOptions from 'src/components/Button/IconButtonOption';
import DialogAddProduct from 'src/components/Dialog/DialogAddProductFlashSale';
import CustomizedSnackBars from 'src/components/Snackbar/SnackbarSocial';
import { buttonColor, WebkitScrollbarRGB } from 'src/constants/styles';
import * as Yup from 'yup';

import { NavigateNext } from '@mui/icons-material';
import { useHistory, useLocation, useRouteMatch } from 'react-router-dom';
import noProduct from 'src/assets/images/marketPlace/box.png';
import { RegText } from 'src/common/string';
import { useDispatch } from 'react-redux';
import { resetProduct } from 'src/store/action/socialProductAction';
import { ResponseApi } from 'src/@types/api';
const useStyles = makeStyles((theme: any) => ({
  wrapCreateSizeChart: {
    padding: 24,
    borderRadius: 10,
    margin: '20px 0 16px',
    background: theme.palette.background.primary,
    boxShadow: '0 1px 4px 0 #00000022'
  },
  productGroup: {},
  wrapEndAdornment: {
    padding: '0px 10px',
    borderLeft: '1px solid #ced0d4'
  },
  required: {
    color: 'red'
  },
  displayFlex: {
    display: 'flex',
    alignItems: 'center'
  },
  wrapTableContainer: {
    marginTop: '24px',
    maxHeight: 650,
    overflow: 'auto',
    border: '1px solid #ccc',
    borderRadius: '8px',
    ...WebkitScrollbarRGB({ borderRadiusTrack: '100px' })
  },
  cellSticky: {
    // position: 'sticky',
    left: 0,
    zIndex: 1
  },
  wideColumn: {
    width: '120px' // Chỉnh độ rộng mong muốn của cột ở đây
  },
  textFieldSelect: {
    width: '140px'
  },
  textFieldInput: {
    width: '150px',
    '& input::-webkit-outer-spin-button, & input::-webkit-inner-spin-button': {
      display: 'none'
    },
    '& input[type=number]': {
      MozAppearance: 'textfield'
    }
  },
  addAndRemoveRow: {
    cursor: 'pointer',
    color: '#2673dd',
    width: '80px',
    margin: 'auto !important'
  },
  borderTable: {
    borderRight: '1px solid #ccc',
    borderBottom: '1px solid #ccc !important'
  },
  productHasLinked: {
    display: 'flex',
    allightItem: 'center',
    justifyContent: 'space-between'
  },
  noProduct: {
    marginTop: '30px',
    textAlign: 'center'
  },
  linkBread: {
    cursor: 'pointer'
  },
  loaderSizeChart: {
    height: '100vh',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center'
  }
}));

interface Props {
  loaderProduct?: any;
  pageId?: string;
}

function CUSizeChart(props: Props) {
  const { loaderProduct, pageId } = props;

  const classes = useStyles();
  const history = useHistory();
  const match: any = useRouteMatch();
  const dispatch = useDispatch();
  const { id: idURL } = match.params;
  const [productGroupList, setProductGroupList] = React.useState([]);
  const [sizeChartId, setSizeChartId] = React.useState<any>('');
  const [sizeInfoSettings, setSizeInfoSettings] = React.useState([]);
  const [otherInfoSettings, setOtherInfoSettings] = React.useState([]);
  const [selectedSettingsList, setSelectedSettingsList] = React.useState<any>(
    []
  );
  const [dataText, setDataText] = React.useState<any>([]);
  const [dataSelected, setDataSelected] = React.useState<any>([]);
  const [typeMeasurementsUnit, setTypeMeasurementsUnit] =
    React.useState<any>('cm');
  const [openDialogAddProduct, setOpenDialogAddProduct] = React.useState(false);
  const [linkedProductList, setLinkedProductList] = React.useState<any>([]);
  const [openSnackbar, setOpenSnackbar] = React.useState(false);
  const [noti, setNoti] = React.useState<any>({
    code: 200,
    message: ''
  });
  const [hasMore, setHasMore] = React.useState(false);
  const [isLoadingSizeChart, setIsLoadingSizeChart] = React.useState(true);

  const titleRef: any = React.useRef(null);

  const totalProductLinked =
    linkedProductList.length > 0 ? linkedProductList.length : 0;
  const measurementsUnit = [
    [
      {
        id: 'cm',
        label: 'cm',
        styleLabel: {
          marginLeft: '16px'
        },
        checkbox: true,
        action: () => {
          setTypeMeasurementsUnit('cm');
        }
      },
      {
        id: 'inch',
        label: 'inch',
        styleLabel: {
          marginLeft: '16px'
        },
        checkbox: true,
        action: () => {
          setTypeMeasurementsUnit('inch');
        }
      }
    ]
  ];

  function useQuery() {
    return new URLSearchParams(useLocation().search);
  }
  let query = useQuery();
  const sizeChartCategoryID = query.get('size_chart_category_id');

  const validationSchema = Yup.object().shape({
    title: Yup.string()
      .matches(RegText, 'Tên không được chứa ký tự đặc biệt')
      .required('Không được để trống')
  });

  const formik = useFormik({
    initialValues: {
      title: ''
    },
    validationSchema: validationSchema,
    onSubmit: values => {}
  });

  React.useEffect(() => {
    if (idURL === 'create') {
      let listSelected = [];
      if (sizeInfoSettings.length) {
        listSelected.push(sizeInfoSettings?.[0]);
      }

      if (otherInfoSettings.length) {
        listSelected.push(otherInfoSettings?.[0]);
      }

      setSelectedSettingsList(listSelected);
    }
  }, [sizeInfoSettings, otherInfoSettings, idURL]);

  React.useEffect(() => {
    if (sizeChartId !== '') {
      getMeasurementsDetailAdmin({
        size_chart_category_id: sizeChartId
      });
    }
  }, [sizeChartId]);

  React.useEffect(() => {
    getListOptionSizeChart();
  }, [pageId]);

  const getListOptionSizeChart = async () => {
    try {
      const res: any = await getListSizeChartCategoryApi();
      if (res.status === 200 && res.data.length > 0) {
        const productsGroups = res.data.map(item => ({
          id: item.id,
          label: item.title,
          styleLabel: {
            marginLeft: '16px'
          },
          checkbox: true,
          action: () => {
            setSizeChartId(item.id);
            setSelectedSettingsList([]);
          }
        }));
        setProductGroupList(productsGroups);

        setDataText([]);
        setDataSelected([]);

        if (idURL === 'create') {
          setSizeChartId(productsGroups[0].id);
        }

        if (idURL !== 'create') {
          const indexMatchIdUrl = productsGroups.findIndex(
            item => item.id === sizeChartCategoryID
          );
          setSizeChartId(productsGroups[indexMatchIdUrl].id);
        }
      }
    } catch (error) {
      console.log(error);
    }
  };

  const getDetailSizeChart = async dataMeasurements => {
    try {
      if (idURL === 'create') return;

      setIsLoadingSizeChart(true);
      const res: ResponseApi = await getDetailSizeChartApi(idURL);
      if (res.status === 200) {
        setHasMore(false);
        setTypeMeasurementsUnit(res.data.measurements_unit);
        formik.setFieldValue('title', res.data.title);

        const rows = res.data.size_chart_informations.map((item, idx) => ({
          id: Date.now() + idx
        }));
        setRows(rows);

        const selectedSettings = dataMeasurements?.filter((item: any) =>
          res.data.measurement_ids.includes(+item.id)
        );

        const listDataTextUpdate: any = [];
        const listDataSelectedUpdate: any = [];

        res?.data?.size_chart_informations.forEach(item => {
          item.informations.forEach(info => {
            const newObj = {
              line: Number(info.line),
              value: info.value,
              measurement_id: info.measurement_id.toString()
            };

            if (!info.title.includes('Size')) {
              // Kiểm tra xem title có chứa "Size" hay không
              listDataTextUpdate.push(newObj);
            } else {
              listDataSelectedUpdate.push(newObj);
            }
          });
        });

        setDataText(listDataTextUpdate);
        setDataSelected(listDataSelectedUpdate);

        setSelectedSettingsList(selectedSettings);
        setLinkedProductList(res.data?.products);
      }
    } catch (error) {
      console.log('🚀 - error:', error);
    } finally {
      setIsLoadingSizeChart(false);
    }
  };

  const getMeasurementsDetailAdmin = async params => {
    try {
      setDataText([]);
      setRows([]);

      const resMeasurements = await getMeasurementsDetailAdminApi(params);
      console.log('🚀 - resMeasurements:', resMeasurements);
      const {
        status,
        data: {
          data: dataMeasurements,
          meta: { total }
        }
      } = resMeasurements;

      if (status === 200 && total > 0) {
        await getDetailSizeChart(dataMeasurements); // Gọi tiếp Api lấy ra các lựa chọn đã chọn, nếu là case update

        const sizeInfoSettingList = dataMeasurements?.filter(
          item => item.measurement_type === 'size_measurements'
        );
        const otherInfoSettingList = dataMeasurements?.filter(
          item => item.measurement_type === 'other_measurements'
        );
        setSizeInfoSettings(sizeInfoSettingList);
        setOtherInfoSettings(otherInfoSettingList);
      } else {
        setSizeInfoSettings([]);
        setOtherInfoSettings([]);
      }
    } catch (error) {
      console.log(error);
    }
  };

  const handleChangeCheckbox = infoChecked => {
    if (selectedSettingsList.length === 0) {
      setSelectedSettingsList([infoChecked]);
    } else {
      const indexFirstMatch = selectedSettingsList.findIndex(
        item => item.id === infoChecked.id
      );
      if (indexFirstMatch < 0) {
        setSelectedSettingsList(prev => [...prev, infoChecked]);
      } else {
        setSelectedSettingsList(prev =>
          prev.filter(item => item.id !== infoChecked.id)
        );
      }
    }

    if (dataText.length > 0 || dataSelected.length > 0) {
      setDataText(prev =>
        prev.filter(item => item.measurement_id !== infoChecked.id)
      );

      setDataSelected(prev =>
        prev.filter(item => item.measurement_id !== infoChecked.id)
      );
    }
  };

  const [rows, setRows] = React.useState<any>([]);
  const handleAddRow = () => {
    if (!selectedSettingsList.length) {
      setOpenSnackbar(true);
      setNoti({
        code: 400,
        message: 'Vui lòng chọn các thiết lập thông số'
      });
      return;
    } else {
      setRows(prevRows => [...prevRows, { id: Date.now() }]);
    }
  };

  const handleRemoveRow = (rowId, line) => {
    setRows(prevRows => prevRows.filter(row => row.id !== rowId));

    const maximumNumberOfLines = Math.max(
      ...dataText.map(item => item.line),
      0
    );

    if (line === maximumNumberOfLines) {
      setDataText(prev => prev.filter(prevData => prevData.line !== line)); // Xoá các item có line === line được truyền vào
      setDataSelected(prev => prev.filter(prevData => prevData.line !== line)); // Xoá các item có line === line được truyền vào

      return;
    } else {
      const cloneDataSelected = [...dataSelected];
      const cloneDataText = [...dataText];

      const filterDataSelected = cloneDataSelected.filter(
        item => item.line !== line
      );
      const filterDataText = cloneDataText.filter(item => item.line !== line);

      const newDataSelected = filterDataSelected.map(item => {
        return {
          ...item,
          line: item.line > line ? item.line - 1 : item.line
        };
      });
      const newDataText = filterDataText.map(item => {
        return {
          ...item,
          line: item.line > line ? item.line - 1 : item.line
        };
      });

      setDataSelected(newDataSelected);
      setDataText(newDataText);
    }
  };

  const handleSelectedOfALine = (event, dataSelect, line) => {
    const updatedData = {
      measurement_id: dataSelect.id,
      value: event.target.value,
      line: line
    };

    // Find the index of the updated data in the array
    const dataIndex = dataSelected.findIndex(
      item => item.measurement_id === dataSelect.id && item.line === line
    );

    // If the data is not in the array, add it
    if (dataIndex === -1) {
      setDataSelected(prevData => [...prevData, updatedData]);
    } else {
      // If the data is already in the array, update it
      setDataSelected(prevData =>
        prevData.map((item, index) =>
          index === dataIndex ? { ...item, value: event.target.value } : item
        )
      );
    }
  };

  const handleInputOfALine = debounce((event, dataInput, line) => {
    const updatedData = {
      measurement_id: dataInput.id,
      value: event.target.value,
      line: line,
      error: event.target.value > 500 || event.target.value <= 0
    };

    // Find the index of the updated data in the array
    const dataIndex = dataText.findIndex(
      item => item.measurement_id === dataInput.id && item.line === line
    );

    // If the data is not in the array, add it
    if (dataIndex === -1) {
      setDataText(prevData => [...prevData, updatedData]);
    } else {
      // If the data is already in the array, update it
      setDataText(prevData =>
        prevData.map((item, index) =>
          index === dataIndex
            ? {
                ...item,
                value: event.target.value,
                error: event.target.value > 500 || event.target.value <= 0
              }
            : item
        )
      );
    }
  }, 400);

  const handleDisableSelect = option => {
    if (option.length <= 0) return;

    const valueSelectedList = dataSelected.map(item => item.value);

    return valueSelectedList.includes(option);
  };

  const handleErrorTextField = (measurement, row) => {
    return dataText.find(
      item => +item.measurement_id === +measurement && +item.line === +row
    )?.error;
  };

  const handleCategory = product => {
    const _breadcrumbsParent = product?.product_category?.parent_tree.map(
      (item, index) => (
        <Link
          underline="hover"
          key={index + 2}
          color={buttonColor.backgroundColor}
          fontSize={14}
          onClick={() => history.push(`/marketplace/categories/${item?.id}`)}
          className={classes.linkBread}
        >
          {item?.text}
        </Link>
      )
    );
    const breadcrumbs = [
      ..._breadcrumbsParent,
      <Link
        underline="hover"
        key={
          product?.product_category?.parent_tree
            ? product?.product_category?.parent_tree.length + 2
            : 2
        }
        color={buttonColor.backgroundColor}
        fontSize={14}
        onClick={() =>
          history.push(
            `/marketplace/categories/${product?.product_category?.id}`
          )
        }
        className={classes.linkBread}
      >
        {product?.product_category?.text}
      </Link>
    ];
    return breadcrumbs;
  };

  const handleProductUnlink = productId => {
    if (!productId) return;
    setLinkedProductList(prev => prev.filter(item => item.id !== productId));
  };

  const handleDefaultTextValue = (typeDefault, row, selected) => {
    if (!row || !selected) return '';

    const data =
      typeDefault === 'text'
        ? dataText
        : typeDefault === 'select'
        ? dataSelected
        : null;

    if (!data) return '';

    const matchValue = data.find(
      item => item.line === row && item.measurement_id === selected.id
    );

    return matchValue ? matchValue.value : '';
  };

  const selectedMeasurementTypeNumber = measurementType =>
    selectedSettingsList.filter(
      item => item?.measurement_type === measurementType
    )?.length;

  const checkedSizeInfoNumber =
    selectedMeasurementTypeNumber('size_measurements');
  const checkedOtherInfoNumber =
    selectedMeasurementTypeNumber('other_measurements');

  const handleCreateSizeChare = async () => {
    try {
      const sizeChartInfoAttList = [...dataSelected, ...dataText];

      const validateDataRows =
        sizeChartInfoAttList.length <
          selectedSettingsList.length * rows.length ||
        sizeChartInfoAttList.some(item => item.value === ''); // Tất cả các file trên các hàng đều phải có dữ liệu

      if (formik.values.title === '') {
        titleRef.current.focus();
      }

      if (
        formik.values.title === '' ||
        validateDataRows ||
        rows.length <= 0 ||
        (sizeInfoSettings.length > 0 && checkedSizeInfoNumber <= 0) ||
        (otherInfoSettings.length > 0 &&
          sizeInfoSettings.length === 0 &&
          checkedOtherInfoNumber <= 0)
      ) {
        const message =
          formik.values.title === ''
            ? 'Hãy nhập Tên bảng kích cỡ'
            : rows.length <= 0
            ? 'Vui lòng thêm dòng'
            : sizeInfoSettings.length > 0 && checkedSizeInfoNumber <= 0
            ? 'Bạn phải thiếp lập thông số size'
            : otherInfoSettings.length > 0 &&
              sizeInfoSettings.length === 0 &&
              checkedOtherInfoNumber <= 0
            ? 'Bạn phải thiết lập các thông số khác'
            : 'Bạn không được để trống các thông số đã chọn';

        setNoti({
          code: 400,
          message: message
        });
        setOpenSnackbar(true);

        return;
      }

      const dataCreate = {
        size_chart: {
          page_id: pageId,
          title: formik.values.title,
          size_chart_category_id: sizeChartId,
          measurements_unit: typeMeasurementsUnit,
          measurement_ids: selectedSettingsList.map(item => item.id),
          product_ids: linkedProductList.map(item => +item.id)
        },
        size_chart_informations_attributes: sizeChartInfoAttList
      };

      if (idURL === 'create') {
        const res = await createSizeChartsApi(dataCreate);
        if (res.status === 200) {
          history.push(
            `/marketplace/shop/size_chart?page_id=${pageId}&page=1&limit=5`
          );
        }
      } else {
        delete dataCreate.size_chart.page_id;
        delete dataCreate.size_chart.size_chart_category_id;

        const res = await updateSizeChartApi(idURL, dataCreate);

        if (res.status === 200) {
          history.push(
            `/marketplace/shop/size_chart?page_id=${pageId}&page=1&limit=5`
          );
        }
      }
    } catch (error: any) {
      setNoti({
        code: 400,
        message:
          error?.response?.data?.error ||
          `${idURL === 'create' ? 'Tạo' : 'Cấp nhật'} bảng quy đổi thất bại`
      });
      setOpenSnackbar(true);
    }
  };

  if (isLoadingSizeChart && idURL !== 'create') {
    return (
      <Box className={classes.loaderSizeChart}>
        <Box className="loader"></Box>
      </Box>
    );
  }

  return (
    <>
      <Box className={classes.wrapCreateSizeChart}>
        <Typography fontSize={18} fontWeight={500} mb={2}>
          Tạo Bảng quy đổi kích cỡ mới
        </Typography>

        <Stack height="90px" direction="row" justifyContent="space-between">
          {idURL === 'create' && (
            <Box>
              <Typography>Nhóm sản phẩm</Typography>
              <IconButtonOptions
                action={() => {
                  setDataSelected([]);
                }}
                name={[productGroupList].map(
                  (el: any) => el.find(item => item.id === sizeChartId)?.label
                )}
                icon={
                  <i
                    style={{ fontSize: '16px', color: 'text.primary' }}
                    className="fa-solid fa-caret-down"
                  ></i>
                }
                openPopup={true}
                style={{
                  justifyContent: 'space-between',
                  padding: '16px 26px',
                  margin: '0px',
                  width: '328px',
                  height: '43px',
                  backgroundColor: 'transparent',
                  border: '1px solid #ccc',
                  borderRadius: '10px'
                }}
                stylePopup={{
                  width: '328px',
                  maxHeight: '400px'
                }}
                options={[productGroupList]}
                optionCheckDefault={sizeChartId}
              />
            </Box>
          )}
          <Box flexDirection={'column'} display={'flex'} width="460px">
            <label htmlFor="title">
              <span className={classes.required}>*</span> Tên bảng kích cỡ
            </label>
            <TextField
              id="title"
              name="title"
              size="small"
              inputRef={titleRef}
              value={formik.values.title}
              onChange={formik.handleChange}
              error={formik.touched.title && Boolean(formik.errors.title)}
              onBlur={formik.handleBlur}
              sx={{ width: '100%' }}
              InputProps={{
                inputProps: {
                  maxLength: 50
                },
                endAdornment: (
                  <Box className={classes.wrapEndAdornment}>
                    <Typography color="#999">{`${formik.values.title.length}/50`}</Typography>
                  </Box>
                )
              }}
            />
            <FormHelperText
              error={formik.touched.title && Boolean(formik.errors.title)}
            >
              {formik.touched.title && formik.errors.title}
            </FormHelperText>
          </Box>
        </Stack>

        {sizeInfoSettings.length > 0 ? (
          <Box mt={1}>
            <Typography>
              <span className={classes.required}>*</span> Thiết Lập Thông Số
              Size
            </Typography>
            <Grid container>
              {sizeInfoSettings?.map((sizeInfo: any) => (
                <Grid
                  key={sizeInfo?.id}
                  item
                  xs={3}
                  className={classes.displayFlex}
                >
                  <Checkbox
                    checked={selectedSettingsList.some(
                      item => item.id === sizeInfo.id
                    )}
                    onChange={() => handleChangeCheckbox(sizeInfo)}
                    inputProps={{ 'aria-label': 'controlled' }}
                  />
                  <Typography>{sizeInfo.title}</Typography>
                </Grid>
              ))}
            </Grid>
          </Box>
        ) : null}

        <Box mt={3}>
          <Typography>
            {sizeInfoSettings.length <= 0 && (
              <span className={classes.required}>*</span>
            )}{' '}
            Thiết Lập Các Thông Số Khác
          </Typography>
          <Grid container>
            {otherInfoSettings.length > 0
              ? otherInfoSettings.map((otherInfo: any) => (
                  <Grid
                    key={otherInfo?.id}
                    item
                    xs={3}
                    className={classes.displayFlex}
                  >
                    <Checkbox
                      checked={selectedSettingsList.some(
                        item => item.id === otherInfo.id
                      )}
                      onChange={() => handleChangeCheckbox(otherInfo)}
                      inputProps={{ 'aria-label': 'controlled' }}
                    />
                    <Typography>{otherInfo.title}</Typography>
                  </Grid>
                ))
              : null}
          </Grid>
        </Box>

        <Box mt={3}>
          <Typography>Đơn vị đo</Typography>
          <IconButtonOptions
            name={measurementsUnit?.map(
              el => el.find(item => item.id === typeMeasurementsUnit)?.label
            )}
            icon={
              <i
                style={{ fontSize: '16px', color: 'text.primary' }}
                className="fa-solid fa-caret-down"
              ></i>
            }
            openPopup={true}
            style={{
              justifyContent: 'space-between',
              padding: '16px 26px',
              margin: '0px',
              width: '150px',
              height: '43px',
              backgroundColor: 'transparent',
              border: '1px solid #ccc',
              borderRadius: '10px'
            }}
            stylePopup={{
              width: '150px'
            }}
            options={measurementsUnit}
            optionCheckDefault="cm"
          />
        </Box>

        <TableContainer className={classes.wrapTableContainer}>
          <Table aria-label="collapsible table" stickyHeader>
            <TableHead>
              <TableRow hover={true}>
                <TableCell align="center" className={classes.borderTable}>
                  STT
                </TableCell>
                {selectedSettingsList.map(item => (
                  <TableCell
                    align="center"
                    key={item.id}
                    className={classes.borderTable}
                  >
                    {item.title}{' '}
                    {item.values.length ? '' : `(${typeMeasurementsUnit})`}
                  </TableCell>
                ))}
                <TableCell
                  align="center"
                  sx={{ borderBottom: '1px solid #ccc' }}
                >
                  Thao Tác
                </TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {rows.map((row, idxRow) => (
                <TableRow key={row.id}>
                  <TableCell align="center" className={classes.borderTable}>
                    {idxRow + 1}
                  </TableCell>

                  {selectedSettingsList.map((selected, idxSelected) => {
                    return (
                      <TableCell
                        align="center"
                        key={selected.id}
                        className={classes.borderTable}
                      >
                        {selected.values.length ? (
                          <TextField
                            size="small"
                            className={classes.textFieldSelect}
                            id="outlined-select-currency"
                            select
                            label="Chọn"
                            onChange={e =>
                              handleSelectedOfALine(e, selected, idxRow + 1)
                            }
                            defaultValue={handleDefaultTextValue(
                              'select',
                              idxRow + 1,
                              selected
                            )}
                            // helperText="Vui lòng chọn"
                          >
                            {selected.values.map((option, idxOp) => (
                              <MenuItem
                                key={idxOp}
                                value={option}
                                disabled={handleDisableSelect(option)}
                              >
                                {option}
                              </MenuItem>
                            ))}
                          </TextField>
                        ) : (
                          <TextField
                            size="small"
                            defaultValue={handleDefaultTextValue(
                              'text',
                              idxRow + 1,
                              selected
                            )}
                            required
                            className={classes.textFieldInput}
                            placeholder="0"
                            type="number"
                            onChange={e =>
                              handleInputOfALine(e, selected, idxRow + 1)
                            }
                            error={handleErrorTextField(
                              selected?.id,
                              idxRow + 1
                            )}
                            helperText={
                              handleErrorTextField(selected?.id, idxRow + 1) &&
                              'Giá trị từ 0 đến 500'
                            }
                          />
                        )}
                      </TableCell>
                    );
                  })}
                  <TableCell
                    align="center"
                    sx={{ borderBottom: '1px solid #ccc' }}
                  >
                    <Typography
                      className={classes.addAndRemoveRow}
                      fontSize={12}
                      onClick={() => handleRemoveRow(row.id, idxRow + 1)}
                    >
                      <i
                        style={{ marginRight: 3 }}
                        className="fa-light fa-trash-can"
                      ></i>{' '}
                      Xoá dòng
                    </Typography>
                  </TableCell>
                </TableRow>
              ))}
              <TableRow hover={true}>
                <TableCell></TableCell>
                {selectedSettingsList.map(item => (
                  <TableCell key={item.id}></TableCell>
                ))}
                <TableCell align="right">
                  <Typography
                    onClick={handleAddRow}
                    fontSize={12}
                    className={classes.addAndRemoveRow}
                  >
                    <i className="fa-light fa-plus"></i> Thêm dòng
                  </Typography>
                </TableCell>
              </TableRow>
            </TableBody>
          </Table>
        </TableContainer>
      </Box>

      <Box className={classes.wrapCreateSizeChart}>
        <Box className={classes.productHasLinked}>
          <Stack>
            <Typography fontSize={18}>Sản phẩm đã liên kết</Typography>
            <Typography fontSize={14}>
              {totalProductLinked}{' '}
              <span style={{ color: '#999' }}>sản phầm đã được liên kết</span>
            </Typography>
          </Stack>

          <ButtonInherit
            style={{ fontSize: 14, margin: '20px 0', width: '180px' }}
            icon={<i className="fa-light fa-plus"></i>}
            label="Thêm sản phẩm"
            action={() => setOpenDialogAddProduct(true)}
            color={buttonColor.backgroundColor}
          />
        </Box>

        <TableContainer className={classes.wrapTableContainer}>
          <Table aria-label="collapsible table" stickyHeader>
            <TableHead>
              <TableRow>
                <TableCell>Sản phẩm</TableCell>
                <TableCell>Ngành hàng</TableCell>
                <TableCell>Doanh số</TableCell>
                <TableCell>Thao tác</TableCell>
              </TableRow>
            </TableHead>
            {hasMore ? (
              Array.from(Array(5).keys()).map((el, idx) => (
                <TableRow key={idx}>
                  <TableCell colSpan={12}>{loaderProduct()}</TableCell>
                </TableRow>
              ))
            ) : linkedProductList.length > 0 ? (
              <TableBody>
                {linkedProductList.map(product => (
                  <TableRow key={product.id}>
                    <TableCell width={550}>
                      <Stack
                        onClick={() => {
                          dispatch(resetProduct());
                          history.push(`/product/${product.id}/about`);
                        }}
                        className={classes.linkBread}
                        direction="row"
                        spacing={1}
                      >
                        <CardMedia
                          sx={{
                            width: '56px',
                            height: 'auto',
                            objectFit: 'contain'
                          }}
                          component="img"
                          src={
                            product?.product_image_attachments?.[0]?.attachment
                              ?.preview_url
                          }
                          alt={product?.title}
                        />

                        <Stack>
                          <Typography>{product?.title}</Typography>
                          <Typography
                            sx={{ color: '#999', fontStyle: 'italic' }}
                          >
                            Mã: {product?.id}
                          </Typography>
                        </Stack>
                      </Stack>
                    </TableCell>
                    <TableCell>
                      <Breadcrumbs
                        separator={<NavigateNext fontSize="small" />}
                        aria-label="breadcrumb"
                      >
                        {handleCategory(product)}
                      </Breadcrumbs>
                    </TableCell>
                    <TableCell>{product?.sold}</TableCell>
                    <TableCell>
                      <Typography
                        color="#2673dd"
                        className={classes.linkBread}
                        fontSize={14}
                        onClick={() => handleProductUnlink(product?.id)}
                      >
                        Huỷ liên kết
                      </Typography>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            ) : (
              <TableRow>
                <TableCell colSpan={12}>
                  <Box className={classes.noProduct}>
                    <img src={noProduct} alt="noProduct" />

                    <Typography sx={{ fontSize: '14px', color: '#ccc' }}>
                      Không có sản phẩm liên kết
                    </Typography>
                  </Box>
                </TableCell>
              </TableRow>
            )}
          </Table>
        </TableContainer>

        <Box sx={{ display: 'flex', justifyContent: 'end', mt: '20px' }}>
          <Box sx={{ display: 'flex', gap: 2 }}>
            <ButtonInherit label="Huỷ" action={() => history.goBack()} />
            <ButtonInherit
              label={idURL === 'create' ? 'Lưu' : 'Cập nhật'}
              action={() => handleCreateSizeChare()}
              color={buttonColor.backgroundColor}
              disabled={!!dataText.some(item => item.error)}
            />
          </Box>
        </Box>
      </Box>

      {openDialogAddProduct && (
        <DialogAddProduct
          open={openDialogAddProduct}
          handleClose={() => {
            setOpenDialogAddProduct(false);
          }}
          listProductsSelected={linkedProductList}
          setListProductsSelected={setLinkedProductList}
        />
      )}

      <CustomizedSnackBars
        open={openSnackbar}
        setOpen={setOpenSnackbar}
        code={noti?.code}
        message={noti?.message}
      />
    </>
  );
}

export default CUSizeChart;
