import React, { useCallback } from "react";
import { useTranslation } from "react-i18next";
import { RangeSlider } from "components";
import { useAppDispatch, useAppSelector } from "hooks/storeHooks";
import { setTickingSpeed, setTickingVolume } from "store";
import {
  StyledRangeInputLabel,
  StyledRangeInputValue,
  StyledRangeInputWrapper,
  StyledTickingOption,
  StyledTickingOptions,
} from "styles";

const TickingSoundOptions: React.FC = () => {
  const { t } = useTranslation();
  const settings = useAppSelector((state) => state.settings);

  const dispatch = useAppDispatch();

  const onVolumeChange = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      dispatch(setTickingVolume(Number(e.target.value)));
    },
    [dispatch]
  );

  const onSpeedChange = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      const speed = Math.round(Number(e.target.value) * 10) / 10;
      dispatch(setTickingSpeed(speed));
    },
    [dispatch]
  );

  return (
    <StyledTickingOptions>
      <StyledTickingOption>
        <StyledRangeInputWrapper>
          <StyledRangeInputLabel>
            {t("settings.tickingVolume")}
          </StyledRangeInputLabel>
          <StyledRangeInputValue>
            {settings.tickingVolume}%
          </StyledRangeInputValue>
        </StyledRangeInputWrapper>
        <RangeSlider
          minValue={0}
          maxValue={100}
          step={5}
          value={settings.tickingVolume}
          onChange={onVolumeChange}
        />
      </StyledTickingOption>
      <StyledTickingOption>
        <StyledRangeInputWrapper>
          <StyledRangeInputLabel>
            {t("settings.tickingSpeed")}
          </StyledRangeInputLabel>
          <StyledRangeInputValue>
            {settings.tickingSpeed.toFixed(1)}x
          </StyledRangeInputValue>
        </StyledRangeInputWrapper>
        <RangeSlider
          minValue={0.5}
          maxValue={2}
          step={0.1}
          value={settings.tickingSpeed}
          onChange={onSpeedChange}
        />
      </StyledTickingOption>
    </StyledTickingOptions>
  );
};

export default React.memo(TickingSoundOptions);
