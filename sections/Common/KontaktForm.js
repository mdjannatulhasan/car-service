/**
 * Import UI Components
 */
import {
    Box,
    Button,
    Checkbox,
    Flex,
    FormControl,
    FormErrorMessage,
    FormLabel,
    Grid,
    GridItem,
    HStack,
    Image,
    Input,
    Link,
    Radio,
    RadioGroup,
    Select,
    Spinner,
    Stack,
    Text,
    Textarea,
    useToast,
} from "@chakra-ui/react";
import { Image as NextImage } from 'next/image';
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
import InputDatePicker from "./InputDatePicker";

/**
 * Exported Component
 */
export const KontaktForm = ({
    workshopData,
}) => {
    // React Datepicker
    const [startDate, setStartDate] = useState(null);

    const toast = useToast();
    const initialValues = {
        message: "",
        fullName: "",
        workshop: "",
        email: "",
        telefon: "",
        agreedTOC: false,
    },
        validationRules = {
            email: yup.string().email().required("*obligatorisk"),
            workshop: yup.string().required("*velg en avdeling"),
            telefon: yup.string().required("*obligatorisk"),
            agreedTOC: yup.boolean().oneOf([true], '*obligatorisk'),
        };

    const router = useRouter();
    // formik for handling forms
    const [isLoading, setIsLoading] = useState(false);
    const formik = useFormik({
        initialValues,
        validationSchema: yup.object().shape(validationRules),
        onSubmit: async (data) => {
            data.date = `${startDate.getDate()}/${startDate.getMonth() + 1
                }/${startDate.getFullYear()}`;
            setIsLoading(true);
            try {
                //console.log(data)
                await axios({
                    method: "POST",
                    url: "/api/submit-form?type=contact",
                    data,
                });
                toast({
                    status: "success",
                    title: "Success! Thank you for contacting us.",
                });
                router.push("/pristilbud-sendt")

            } catch (err) {
                const errorMessage = err.response?.data?.message || err.message;
                toast({ status: "error", title: errorMessage });
            }
            setIsLoading(false);
        },
    });
    const steptwo = async () => {
        await formik.setTouched({ ...formik.touched, ['licensePlate']: true });
        console.log(formik.errors)
        if (!formik.errors.licensePlate && formik.touched.licensePlate) {
            increaseStep();
        }
    };
    return (
        <form onSubmit={formik.handleSubmit}>
            <Grid
                templateColumns={{
                    base: `repeat(${1}, 1fr)`,
                    sm: `repeat(${1}, 1fr)`,
                    md: `repeat(${2}, 1fr)`,
                    lg: `repeat(${2}, 1fr)`,
                }}
                gap={5}
                borderRadius={6}
            >
                <GridItem colSpan={{ lg: 2 }}>
                    <FormControl>
                        <Input
                            type={"text"}
                            placeholder={"Ditt navn"}
                            _placeholder={{ color: "#cccccc" }}
                            {...formik.getFieldProps("fullName")}
                        />
                    </FormControl>
                </GridItem>
                <GridItem colSpan={{ lg: 2 }}>
                    <FormControl>
                        <Select
                            name="workshop"
                            placeholder="Velg avdeling"

                            onChange={(e) => {
                                formik.setFieldValue("workshop", e.target.value);
                            }}
                        >
                            {workshopData?.map((workshop) => (
                                <option key={workshop?.id} value={workshop?.slug}>
                                    {workshop?.name}
                                </option>
                            ))}
                        </Select>
                        {formik.errors.workshop && formik.touched.workshop ? (
                            <Text color='red'>{formik.errors.workshop}</Text>
                        ) : null}
                    </FormControl>
                </GridItem>
                <GridItem colSpan={1}>
                    <FormControl>
                        <Input
                            type={"email"}
                            placeholder={"Mail"}
                            _placeholder={{ color: "#cccccc" }}

                            {...formik.getFieldProps("email")}
                            name='email'
                        />
                        {formik.errors.email && formik.touched.email ? (
                            <Text color='red'>{formik.errors.email}</Text>
                        ) : null}
                    </FormControl>
                </GridItem>
                <GridItem colSpan={1}>
                    <FormControl>
                        <Input
                            type={"text"}
                            placeholder={"Telefon"}
                            _placeholder={{ color: "#cccccc" }}

                            {...formik.getFieldProps("telefon")}
                            name='telefon'
                        />
                        {formik.errors.telefon && formik.touched.telefon ? (
                            <Text color='red'>{formik.errors.telefon}</Text>
                        ) : null}
                    </FormControl>
                </GridItem>
                <GridItem colSpan={{ lg: 2 }}>
                    <FormControl>
                        <Textarea
                            placeholder={"Noen beskjed til oss?"}
                            _placeholder={{ color: "#cccccc" }}
                            name='message'
                            {...formik.getFieldProps("message")}
                        />
                    </FormControl>
                </GridItem>
                <GridItem colSpan={{ lg: 2 }}>
                    <FormControl>
                        <Checkbox
                            colorScheme='green'
                            type={"checkbox"}
                            placeholder={"Ønsket avdeling"}
                            {...formik.getFieldProps("agreedTOC")}
                            name='agreedTOC'
                        >Jeg godkjenner <Link href='/personvern'>personvern & vilkårene</Link> for å bestille time. <Box as='span' color='red'>*</Box> {formik.errors.agreedTOC && formik.touched.agreedTOC ? (
                            <Box as='span' color='red'>{formik.errors.agreedTOC}</Box>
                        ) : null}</Checkbox>

                    </FormControl>
                </GridItem>
            </Grid>
            <Flex justify="space-between" gap={8} mt={8}>
                <Box textAlign="center" width={'100%'}>
                    {!isLoading ?
                        <Button
                            type="submit"
                            textAlign="center"
                            bg={"brand.btn"}
                            color="white"
                            borderRadius={8}
                            size="lg"
                            onClick={formik.handleSubmit}
                            _hover={{ bg: "transparent", color: "brand.btn" }}
                            border="1px solid"
                            borderColor="brand.btn"
                            width={'100%'}
                        >
                            <HStack>
                                <span>Send</span>
                            </HStack>
                        </Button>
                        :
                        <Button
                            textAlign="center"
                            bg={"brand.btn"}
                            color="white"
                            borderRadius={8}
                            size="lg"
                            opacity={.7}
                            _hover={{ bg: "transparent", color: "brand.btn" }}
                            border="1px solid"
                            borderColor="brand.btn"
                            width={'100%'}
                        >
                            <HStack>
                                <Spinner size="sm" />
                                <span>Sending...</span>
                            </HStack>
                        </Button>
                    }
                </Box>
            </Flex>
        </form>
    );
};
