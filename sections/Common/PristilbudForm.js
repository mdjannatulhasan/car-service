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

import uploadIcon from "./../../images/upload.svg";
import { useRouter } from "next/router";

/**
 * Exported Component
 */
export const PristilbudForm = ({
    servicesData,
    increaseStep,
    decreaseStep,
    step,
    workshopData,
}) => {
    const router = useRouter()
    const toast = useToast();
    const initialValues = {
        services: [],
        message: "",
        licensePlate: "",
        fullName: "",
        workshop: "",
        email: "",
        distance: "",
        telefon: "",
        agreedRegCorrect: false,
        agreedTOC: false,
        fileUploaded: null
    },
        validationRules = {
            licensePlate: yup.string().required("*obligatorisk"),
            email: yup.string().email().required("*obligatorisk"),
            workshop: yup.string().required("*velg en avdeling"),
            telefon: yup.string().required("*obligatorisk"),
            distance: yup.string().required("*obligatorisk"),
            agreedRegCorrect: yup.boolean().oneOf([true], '*obligatorisk'),
            agreedTOC: yup.boolean().oneOf([true], '*obligatorisk'),
        };

    // chakra for handling radio
    const [value, setValue] = useState("1");
    const [img, setImg] = useState();

    // formik for handling forms
    const [isLoading, setIsLoading] = useState(false);
    const fileUpload = (e) => {
        const reader = new FileReader();
        reader.onload = () => {
            if (reader.readyState === 2) {
                setImg(reader.result);
            }
        }
        reader.readAsDataURL(e.currentTarget.files[0]);
    }
    const formik = useFormik({
        initialValues,
        validationSchema: yup.object().shape(validationRules),
        onSubmit: async (data) => {
            data.imgbase64 = img;
            setIsLoading(true);
            try {
                await axios({
                    method: "POST",
                    url: "/api/submit-form?type=pristilbud",
                    data,
                });
                router.push("/pristilbud-sendt")
            } catch (err) {
                const errorMessage = err.response?.data?.message || err.message;
                toast({ status: "error", title: errorMessage });
            }
            setIsLoading(false);
        },
    });

    const steptwo = () => {
        formik.setTouched({ ...formik.touched, ['licensePlate']: true, ['distance']: true, ['workshop']: true });
        console.log(formik.errors)
        if (!formik.errors.licensePlate && formik.touched.licensePlate && !formik.errors.distance && formik.touched.distance && !formik.errors.workshop && formik.touched.workshop) {
            increaseStep();
        }
    };

    return (
        <form onSubmit={formik.handleSubmit}>
            <Grid
                display={step === 1 ? "grid" : "none"}
                templateColumns={{
                    base: `repeat(${1}, 1fr)`,
                    sm: `repeat(${1}, 1fr)`,
                    md: `repeat(${2}, 1fr)`,
                    lg: `repeat(${2}, 1fr)`,
                }}
                gap={5}
                boxShadow="0px 4px 12px rgba(0, 0, 0, 0.16)"
                p={10}
                borderRadius={6}
            >
                <GridItem colSpan={{ lg: 2 }}>
                    <FormControl>
                        <Input
                            type={"text"}
                            placeholder={"Angi skiltnummer på bilen din"}
                            _placeholder={{ color: "#cccccc" }}
                            bg="#F1F1F3"
                            {...formik.getFieldProps("licensePlate")}
                        />
                        {formik.errors.licensePlate && formik.touched.licensePlate ? (
                            <Text color='red'>{formik.errors.licensePlate}</Text>
                        ) : null}
                    </FormControl>
                </GridItem>
                <GridItem colSpan={1}>
                    <FormControl>
                        <Input
                            type={"text"}
                            placeholder={"Hvor mye har bilen kjørt?"}
                            _placeholder={{ color: "#cccccc" }}
                            bg="#F1F1F3"
                            {...formik.getFieldProps("distance")}
                            name='distance'
                        />
                        {formik.errors.distance && formik.touched.distance ? (
                            <Text color='red'>{formik.errors.distance}</Text>
                        ) : null}
                    </FormControl>
                </GridItem>
                <GridItem colSpan={1}>
                    <FormControl>
                        <Select
                            name="workshop"
                            placeholder="Ønsket avdeling"
                            bg="#F1F1F3"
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
                <GridItem colSpan={{ lg: 2 }}>
                    <FormControl>
                        <Textarea
                            placeholder={"Beskjed"}
                            _placeholder={{ color: "#cccccc" }}
                            bg="#F1F1F3"
                            {...formik.getFieldProps("message")}
                            name='dato'
                            onChange={(e) => {
                                formik.setFieldValue("message", e.target.value);
                            }}
                        />
                        {formik.errors.message && formik.touched.message ? (
                            <Text color='red'>{formik.errors.message}</Text>
                        ) : null}
                    </FormControl>
                </GridItem>
                <GridItem colSpan={{ lg: 2 }}>
                    <FormLabel for='fileUpload' border='1px dashed rgba(0, 0, 0, 0.25)' p={3} rounded={'8px'}>
                        <Flex gap={5}>
                            <Image as={NextImage} src={uploadIcon.src} alt='Upload Icon'></Image>
                            <Box>
                                <Text fontSize={14}>Last opp bilde eller filer</Text>
                                <Text fontSize={15} color='rgba(0, 0, 0, 0.4)' fontWeight={300} mt={1}>JPG, PNG or PDF, filer ikke mer enn 10MB</Text>
                            </Box>
                        </Flex>
                    </FormLabel>
                    <Input
                        display='none'
                        id='fileUpload'
                        type={'file'}
                        placeholder={"File"}
                        _placeholder={{ color: "#cccccc" }}
                        {...formik.getFieldProps("fileUploaded")}
                        name='fileUploaded'
                        onChange={(e) => {
                            formik.setFieldValue("fileUploaded", fileUpload(e));
                        }}
                        value={undefined}
                        border='0px solid'
                        px={0}
                        py={1}
                    />
                    {formik.errors.fileUploaded && formik.touched.fileUploaded ? (
                        <Text color='red'>{formik.errors.fileUploaded}</Text>
                    ) : null}
                </GridItem>
            </Grid>
            <Grid
                display={step === 2 ? "grid" : "none"}
                templateColumns={{
                    base: `repeat(${1}, 1fr)`,
                    sm: `repeat(${1}, 1fr)`,
                    md: `repeat(${2}, 1fr)`,
                    lg: `repeat(${2}, 1fr)`,
                }}
                gap={5}
                boxShadow="0px 4px 12px rgba(0, 0, 0, 0.16)"
                p={10}
                borderRadius={6}
            >
                <GridItem colSpan={1}>
                    <FormControl>
                        <Input
                            type={"text"}
                            placeholder={"Ditt navn"}
                            _placeholder={{ color: "#cccccc" }}
                            bg="#F1F1F3"
                            {...formik.getFieldProps("fullName")}
                        />
                    </FormControl>
                </GridItem>
                <GridItem colSpan={1}>
                    <FormControl>
                        <Input
                            type={"text"}
                            placeholder={"Telefonnummer"}
                            _placeholder={{ color: "#cccccc" }}
                            bg="#F1F1F3"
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
                        <Input
                            type={"email"}
                            placeholder={"Din mail"}
                            _placeholder={{ color: "#cccccc" }}
                            bg="#F1F1F3"
                            {...formik.getFieldProps("email")}
                            name='email'
                        />
                        {formik.errors.email && formik.touched.email ? (
                            <Text color='red'>{formik.errors.email}</Text>
                        ) : null}
                    </FormControl>
                </GridItem>

                <GridItem colSpan={{ lg: 2 }}>
                    <FormControl>
                        <Checkbox
                            colorScheme="green"
                            type={"checkbox"}
                            placeholder={"Ønsket avdeling"}
                            {...formik.getFieldProps("agreedRegCorrect")}
                            name='agreedRegCorrect'
                        >Jeg bekrefter at skiltnummer er riktig. <Box as='span' color='red'>*</Box> {formik.errors.agreedRegCorrect && formik.touched.agreedRegCorrect ? (
                            <Box as='span' color='red'>{formik.errors.agreedRegCorrect}</Box>
                        ) : null}</Checkbox>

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
                        >Jeg godkjenner <Link href="/personvern">personvern</Link> og vilkårene. <Box as='span' color='red'>*</Box> {formik.errors.agreedTOC && formik.touched.agreedTOC ? (
                            <Box as='span' color='red'>{formik.errors.agreedTOC}</Box>
                        ) : null}</Checkbox>

                    </FormControl>
                </GridItem>
            </Grid>
            <Flex justify="space-between" gap={8} mt={8}>
                <Flex justify="space-between" flexGrow={1}>
                    {step > 1 && (
                        <Button
                            textAlign="center"
                            bg={"#ffffff"}
                            color="brand.btn"
                            borderRadius={8}
                            size="lg"
                            onClick={() => decreaseStep()}
                            _hover={{ bg: "brand.btn", color: "white" }}
                            border="1px solid"
                            borderColor="brand.btn"
                            mr={6}
                        >
                            Forrige
                        </Button>
                    )}

                    {step !== 2 && (
                        <Button
                            textAlign="center"
                            bg={"brand.btn"}
                            color="white"
                            borderRadius={8}
                            size="lg"
                            onClick={() => { steptwo(); }}
                            _hover={{ bg: "transparent", color: "brand.btn" }}
                            border="1px solid"
                            borderColor="brand.btn"
                        >
                            Neste
                        </Button>
                    )}
                </Flex>
                {step == 2 && (
                    <Box textAlign="center">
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
                            >
                                <HStack>
                                    <Spinner size="sm" />
                                    <span>Sending...</span>
                                </HStack>
                            </Button>
                        }
                    </Box>
                )}
            </Flex>
        </form>
    );
};
