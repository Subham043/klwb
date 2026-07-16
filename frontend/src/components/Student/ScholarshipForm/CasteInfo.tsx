import { Col, Grid, Row } from "rsuite";
import TextInput from "../../FormInput/TextInput";
import SelectInput from "../../FormInput/SelectInput";
import classes from "./index.module.css";
import {
  Control,
  FieldErrors,
  UseFormSetValue,
  UseFormWatch,
} from "react-hook-form";
import { ScholarshipFormSchemaType } from "./schema";
import FileInput from "../../FormInput/FileInput";
import FileViewer from "../../FileViewer";
import ModalCardContainer from "../../MainCards/ModalCardContainer";

type PropType = {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  control: Control<ScholarshipFormSchemaType, any>;
  errors: FieldErrors<ScholarshipFormSchemaType>;
  watch: UseFormWatch<ScholarshipFormSchemaType>;
  type?: "apply" | "resubmit";
  cast_certificate?: string | null;
  setValue: UseFormSetValue<ScholarshipFormSchemaType>;
};

export default function CastInfo({
  control,
  errors,
  watch,
  setValue,
  type = "apply",
  cast_certificate,
}: PropType) {
  const is_scst = watch("is_scst");
  const category = watch("category");

  return (
    <div className="mb-1">
      <ModalCardContainer
        header={
          <div className="text-center">
            <h5 className={classes.inner_main_heading}>
              Does the student belong to the Scheduled Castes / Scheduled
              Tribes? If so Xerox copy of the caste certificate obtained from
              the Tahsildar To be Attached
            </h5>
            <h6 className={classes.inner_sub_heading}>
              ವಿದ್ಯಾರ್ಥಿಯು ಪರಿಶಿಷ್ಠ ಜಾತಿ/ಪರಿಶಿಷ್ಠ ಪಂಗಡಗಳಿಗೆ ಸೇರಿದವರೇ ? ಹಾಗಿದ್ದರೆ
              ತಹಶೀಲ್ದಾರರಿಂದ ಪಡೆದ ಜಾತಿ ಪ್ರಮಾಣ ಪತ್ರದ ಜೆರಾಕ್ಸ್ ಪ್ರತಿಯನ್ನು
              ಲಗತ್ತಿಸಬೇಕು
            </h6>
          </div>
        }
      >
        <Grid fluid>
          <Row gutter={30}>
            <Col
              className="pb-1"
              md={is_scst === "1" && category === "sc" ? 8 : 12}
              sm={24}
              xs={24}
            >
              <SelectInput
                name="is_scst"
                label="Scheduled Castes / Scheduled Tribes?"
                resetHandler={() => {
                  setValue("category", "");
                  setValue("sc_category", undefined);
                }}
                data={[
                  { label: "Yes", value: "1" },
                  { label: "No", value: "0" },
                ]}
                control={control}
                error={errors.is_scst?.message}
              />
            </Col>
            <Col
              className="pb-1"
              md={is_scst === "1" && category === "sc" ? 8 : 12}
              sm={24}
              xs={24}
            >
              {is_scst === "1" && (
                <SelectInput
                  name="category"
                  label="Category"
                  data={[
                    { label: "SC", value: "sc" },
                    { label: "ST", value: "st" },
                  ]}
                  control={control}
                  error={errors.category?.message}
                  resetHandler={() => {
                    setValue("sc_category", undefined);
                  }}
                />
              )}
              {is_scst === "0" && (
                <SelectInput
                  name="category"
                  label="Category"
                  data={[
                    { label: "General", value: "general" },
                    { label: "OBC", value: "obc" },
                  ]}
                  control={control}
                  error={errors.category?.message}
                />
              )}
            </Col>
            {is_scst === "1" && category === "sc" && (
              <Col className="pb-1" md={8} sm={24} xs={24}>
                <SelectInput
                  name="sc_category"
                  label="SC Category"
                  data={[
                    { label: "SC-Pravarga-A", value: "SC-Pravarga-A" },
                    { label: "SC-Pravarga-B", value: "SC-Pravarga-B" },
                    { label: "SC-Pravarga-C", value: "SC-Pravarga-C" },
                  ]}
                  control={control}
                  error={errors.sc_category?.message}
                />
              </Col>
            )}
          </Row>
          {is_scst === "1" && (
            <Row gutter={30}>
              <Col className="pb-1" md={12} sm={24} xs={24}>
                <div>
                  <FileInput
                    name="cast_certificate"
                    accept="application/pdf"
                    label="Attach Cast Certificate"
                    helpText=" Only PDF is allowed (It should be less than 515kb)"
                    control={control}
                    error={errors.cast_certificate?.message}
                  />
                  {type === "resubmit" && cast_certificate && (
                    <FileViewer src={cast_certificate} />
                  )}
                </div>
              </Col>
              <Col className="pb-1" md={12} sm={24} xs={24}>
                <TextInput
                  name="cast_no"
                  label="Caste certificate number"
                  control={control}
                  error={errors.cast_no?.message}
                />
              </Col>
            </Row>
          )}
        </Grid>
      </ModalCardContainer>
    </div>
  );
}
