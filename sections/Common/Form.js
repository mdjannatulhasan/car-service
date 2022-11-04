/**
 * Import UI Components
 */
import {
    Box,
    Button,
    Checkbox,
    FormControl,
    FormErrorMessage,
    FormLabel,
    Grid,
    GridItem,
    HStack,
    Input,
    Radio,
    RadioGroup,
    Spinner,
    Stack,
    Text,
    Textarea,
    useToast,
} from "@chakra-ui/react";

/**
 * Import Hooks
 */
import { useFormik, Field } from "formik";
import React, { useState } from "react";

/**
 * Import Utils
 */
import * as yup from "yup";
import axios from "axios";
import { useRouter } from "next/router";

/**
 * Exported Component
 */
export const Form = ({
    api,
    method,
    fields,
    success,
    button,
    columns = 1,
    columnsSm = 1,
    columnsMd = 1,
    columnsBase = 1,
    color,
    inputBg,
    plColor,
}) => {
    const toast = useToast();
    const initialValues = {},
        validationRules = {};

    // extract initial values and validation rules from props
    Object.keys(fields).forEach((key) => {
        initialValues[key] = fields[key].initialValue || "";
        validationRules[key] = fields[key].validate;
    });

    // chakra for handling radio
    const [value, setValue] = useState("1");
    const router = useRouter();

    // formik for handling forms
    const [isLoading, setIsLoading] = useState(false);
    const formik = useFormik({
        initialValues,
        validationSchema: yup.object().shape(validationRules),
        onSubmit: async (data) => {
            setIsLoading(true);
            try {
                await axios({
                    method: method,
                    url: api,
                    data,
                });
                if (success.redirect) {
                    router.push(success.redirect)
                };
            } catch (err) {
                const errorMessage = err.response?.data?.message || err.message;
                toast({ status: "error", title: errorMessage });
            }
            setIsLoading(false);
        },
    });

    return (
        <form onSubmit={formik.handleSubmit}>
            {/* render form inputs */}
            <Grid
                templateColumns={{
                    base: `repeat(${columnsBase}, 1fr)`,
                    sm: `repeat(${columnsSm}, 1fr)`,
                    md: `repeat(${columnsMd}, 1fr)`,
                    lg: `repeat(${columns}, 1fr)`,
                }}
                gap={4}
            >
                {Object.entries(fields).map(([key, field]) => {
                    if (field.type == "radio") {
                        return (
                            <GridItem key={key} colSpan={{ lg: field.colSpan || 1 }}>
                                <FormControl
                                    isInvalid={formik.touched[key] && formik.errors[key]}
                                >
                                    <FormLabel color="sectionText.500">{field.label}</FormLabel>
                                    <RadioGroup onChange={setValue} value={value}>
                                        <Stack direction="column" color="sectionText.500">
                                            {field.radioValues.map((radio, index) => (
                                                <Radio value={radio.value} id={index} key={index}>
                                                    {radio.label}
                                                </Radio>
                                            ))}
                                        </Stack>
                                    </RadioGroup>
                                </FormControl>
                            </GridItem>
                        );
                    } else if (field.type == "textarea") {
                        return (
                            <GridItem key={key} colSpan={{ lg: field.colSpan || 1 }}>
                                <FormControl
                                    isInvalid={formik.touched[key] && formik.errors[key]}
                                >
                                    {field.label && (
                                        <FormLabel color={color || "sectionText.500"}>
                                            {field?.label}
                                        </FormLabel>
                                    )}
                                    <Textarea
                                        placeholder={field.placeholder}
                                        size="sm"
                                        borderRadius={6}
                                        bg={inputBg}
                                        color={color}
                                        _placeholder={{ color: "inherit" }}
                                        {...formik.getFieldProps(key)}
                                    />
                                </FormControl>
                            </GridItem>
                        );
                    } else if (field.type == "checkbox") {
                        return (
                            <GridItem key={key} colSpan={{ base: field.colSpanBase || 1, lg: field.colSpan || 1 }}>
                                <FormControl
                                    isInvalid={formik.touched[key] && formik.errors[key]}
                                >
                                    <Checkbox
                                        textAlign='left'
                                        color={color || "sectionText.500"}
                                        colorScheme='green'
                                        type={"checkbox"}
                                        {...formik.getFieldProps("agreedTOC")}
                                        name={field?.name}
                                        w='full'
                                    >
                                        <Box as='span' dangerouslySetInnerHTML={{ __html: field?.label }}></Box><Box as='span' color='red'>*</Box> {formik.errors.agreedTOC && formik.touched.agreedTOC ? (
                                            <Box as='span' color='red'>{formik.errors[key]}</Box>
                                        ) : null}
                                    </Checkbox>
                                </FormControl>
                            </GridItem>
                        );
                    } else {
                        return (
                            <GridItem key={key} colSpan={{ lg: field.colSpan || 1 }}>
                                <FormControl
                                    isInvalid={formik.touched[key] && formik.errors[key]}
                                >
                                    {field.label && (
                                        <FormLabel color={color || "sectionText.500"}>
                                            {field?.label}
                                        </FormLabel>
                                    )}
                                    <Input
                                        type={field.type}
                                        {...formik.getFieldProps(key)}
                                        placeholder={field?.placeholder}
                                        bg={inputBg}
                                        color={color}
                                        _placeholder={{ color: plColor || "inherit" }} />
                                    <FormErrorMessage>{formik.errors[key]}</FormErrorMessage>
                                </FormControl>
                            </GridItem>
                        );
                    }
                })}
                {button?.colSpanBase && (
                    <GridItem colSpan={{
                        base: button.colSpanBase || 1,
                        md: button.colSpanMd || 1,
                        sm: button.colSpanSm || 1,
                        lg: button.colSpanLg || 1,
                    }}>
                        <Button
                            type="submit"
                            w="full"
                            bg={button?.bg || "brand.btn"}
                            color="white"
                            borderRadius={4}
                            size="lg"
                            onClick={formik.handleSubmit}
                            _hover={{ bg: "transparent", color: "brand.btn" }}
                            border="1px solid"
                            borderColor="brand.btn"
                            height="40px"
                        >
                            <HStack>
                                {isLoading && <Spinner size="sm" />}
                                {isLoading ? (
                                    <span>{button.loadingText}</span>
                                ) : (
                                    <span>{button.text}</span>
                                )}
                            </HStack>
                        </Button>
                    </GridItem>
                )}
            </Grid>
            {!button?.colSpanBase && (
                <Box textAlign="center">
                    {!isLoading ?
                        <Button
                            boxShadow={'0px 10px 12px -3px rgb(0 0 0 / 10%), 0px 4px 6px -2px rgb(0 0 0 / 5%)'}
                            type="submit"
                            mt={8}
                            w={button.width || 'full'}
                            bg={button?.bg || "brand.btn"}
                            color="white"
                            borderRadius={4}
                            size="lg"
                            onClick={formik.handleSubmit}
                            _hover={{ bg: "transparent", color: "brand.btn" }}
                            border="1px solid"
                            borderColor="brand.btn"
                        >
                            <HStack>
                                <span>Send</span>
                            </HStack>
                        </Button>
                        :
                        <Button
                            boxShadow={'0px 10px 12px -3px rgb(0 0 0 / 10%), 0px 4px 6px -2px rgb(0 0 0 / 5%)'}

                            mt={8}
                            w={button.width || 'full'}
                            bg={button?.bg || "brand.btn"}
                            color="white"
                            borderRadius={4}
                            size="lg"
                            _hover={{ bg: "transparent", color: "brand.btn" }}
                            border="1px solid"
                            borderColor="brand.btn"
                        >
                            <HStack>
                                <Spinner size="sm" />
                                <span>Sending...</span>
                            </HStack>
                        </Button>
                    }
                </Box>
            )}
        </form >
    );
};
