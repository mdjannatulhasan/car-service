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
export const FormMultistep = ({
    servicesData,
    increaseStep,
    decreaseStep,
    step,
    workshopData,
}) => {
    // React Datepicker
    const [startDate, setStartDate] = useState(null);

    const toast = useToast();
    const initialValues = {
        services: [],
        message: "",
        licensePlate: "",
        fullName: "",
        workshop: "",
        email: "",
        telefon: "",
        date: "",
        noen: "",
        agreedTOC: false,
    },
        validationRules = {
            licensePlate: yup.string().required("*obligatorisk"),
            email: yup.string().email().required("*obligatorisk"),
            workshop: yup.string().required("*velg en avdeling"),
            telefon: yup.string().required("*obligatorisk"),
            // dato: yup.date().required("*obligatorisk"),
            agreedTOC: yup.boolean().oneOf([true], '*obligatorisk'),
        };

    // chakra for handling radio
    const [value, setValue] = useState("1");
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
                    url: "/api/submit-form?type=bestill",
                    data,
                });
                toast({
                    status: "success",
                    title: "Success! Thank you for contacting us.",
                });
                router.push("/takk-for-bestilling")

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
                display={step === 1 ? "grid" : "none"}
                templateColumns={{
                    base: `repeat(${1}, 1fr)`,
                    sm: `repeat(${1}, 1fr)`,
                    md: `repeat(${2}, 1fr)`,
                    lg: `repeat(${2}, 1fr)`,
                }}
                gap={10}
                className='serviceCheckbox'
            >
                <GridItem colSpan={2}>
                    <FormControl>
                        <Grid
                            color="sectionText.500"
                            templateColumns={{
                                base: `repeat(${1}, 1fr)`,
                                sm: `repeat(${1}, 1fr)`,
                                md: `repeat(${2}, 1fr)`,
                                lg: `repeat(${5}, 1fr)`,
                            }}
                            gap={7}
                            my={5}
                        >
                            {servicesData?.map((service) => (
                                <GridItem key={service?.id}>
                                    <Checkbox
                                        boxShadow='0px 10px 12px -3px rgba(0, 0, 0, 0.1), 0px 4px 6px -2px rgba(0, 0, 0, 0.05)'
                                        value={service?.name}
                                        height="100%"
                                        width="100%"
                                        onChange={(e) => {
                                            const service = e.target.value,
                                                checked = e.target.checked;
                                            if (checked) {
                                                formik.setFieldValue("services", [
                                                    ...formik.values.services,
                                                    service,
                                                ]);
                                            } else {
                                                formik.setFieldValue(
                                                    "services",
                                                    formik.values.services.filter((el) => el !== service)
                                                );
                                            }
                                        }}

                                        borderRadius="8px"
                                    >
                                        {/* <Flex
                                            direction="column"
                                            justify="center"
                                            align="center"
                                            boxShadow="0px 10px 12px -3px rgba(0, 0, 0, 0.14), 0px 4px 6px -2px rgba(0, 0, 0, 0.05)"
                                            p={{ base: "10px", lg: "30px" }}
                                            borderRadius="8px"
                                            height="100%"
                                            width="100%"
                                        >
                                            <Flex bg='#ffffff' p={7} borderRadius={100} width='120px' height='120px' boxShadow='1px 4px 10px rgba(0, 0, 0, 0.15)'>
                                                <Image as={NextImage} src={`${service?.imageIcon2}`} alt=''></Image>
                                            </Flex>
                                            <Text
                                                fontSize={{ base: 18, lg: 18 }}
                                                color="#262125"
                                                fontWeight={500}
                                                mt={4}
                                            >
                                                {service?.name}
                                            </Text>
                                        </Flex> */}
                                        <Flex gap={2}
                                            p={2}
                                            align="center"
                                            borderRadius="8px"
                                            height="100%"
                                            width="100%"
                                            padding={5}
                                        >
                                            <Flex borderRadius={100} width='25px' height='25px'>
                                                <Image as={NextImage} src={`${service?.imageIcon2}`} alt=''></Image>
                                            </Flex>
                                            <Text
                                                fontSize={{ base: 18, lg: 20 }}
                                                color="#262125"
                                                fontWeight={400}
                                            >
                                                {service?.name}
                                            </Text>
                                        </Flex>
                                    </Checkbox>
                                </GridItem>
                            ))}
                        </Grid>
                    </FormControl>
                </GridItem>
                <GridItem colSpan={2}>
                    <FormControl>
                        <FormLabel color={"sectionText.500"}>Beskjed</FormLabel>
                        <Textarea
                            // onChange={handleInputChange}
                            placeholder={"Skriv her"}
                            size="sm"
                            borderRadius={6}
                            bg={"inputBg"}
                            color={"color"}
                            {...formik.getFieldProps("message")}
                        />
                    </FormControl>
                </GridItem>
            </Grid>
            <Box
                display={step === 2 ? "block" : "none"}
                boxShadow="0px 4px 12px rgba(0, 0, 0, 0.16)"
                p={10}
                borderRadius={8}
            >
                <Text color="#4B4B4B" fontSize={24} fontWeight={500}>
                    Skiltnummer
                </Text>
                <Text color="#4B4B4B" fontSize={18} fontWeight={300} my={6}>
                    Skriv inn ditt skiltnummer, forsikre deg om at skriver riktig
                    skiltnummer.
                </Text>
                <FormControl>
                    <Input
                        type={"text"}
                        placeholder={"Hva er ditt skiltnummer?"}
                        _placeholder={{ color: "#cccccc" }}
                        mt={4}
                        bg="#F1F1F3"
                        {...formik.getFieldProps("licensePlate")}
                        name='licensePlate'
                    />
                    {formik.errors.licensePlate && formik.touched.licensePlate ? (
                        <Text color='red'>{formik.errors.licensePlate}</Text>
                    ) : null}
                </FormControl>
            </Box>
            <Grid
                display={step === 3 ? "grid" : "none"}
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
                            placeholder={"Navn"}
                            _placeholder={{ color: "#cccccc" }}
                            bg="#F1F1F3"
                            {...formik.getFieldProps("fullName")}
                        />
                    </FormControl>
                </GridItem>
                <GridItem colSpan={1}>
                    <FormControl>
                        <Select
                            name="workshop"
                            placeholder="Velg avdeling"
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
                <GridItem colSpan={1}>
                    <FormControl>
                        <Input
                            type={"email"}
                            placeholder={"Mail"}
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
                <GridItem colSpan={1}>
                    <FormControl>
                        <Input
                            type={"text"}
                            placeholder={"Telefon"}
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
                <GridItem colSpan={1}>
                    <FormControl>
                        <Input
                            type={"text"}
                            placeholder={"Noen beskjed til oss?"}
                            _placeholder={{ color: "#cccccc" }}
                            name='noen'
                            {...formik.getFieldProps("noen")}
                            bg="#F1F1F3"
                        />

                    </FormControl>
                </GridItem>
                <GridItem colSpan={1}>
                    <FormControl>
                        <InputDatePicker setStartDate={setStartDate} startDate={startDate} />
                        {formik.errors.dato && formik.touched.dato ? (
                            <Text color='red'>{formik.errors.dato}</Text>
                        ) : null}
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
                    {step == 2 && (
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
                    {step == 1 && (
                        <Button
                            textAlign="center"
                            bg={"brand.btn"}
                            color="white"
                            borderRadius={8}
                            size="lg"
                            onClick={() => increaseStep()}
                            _hover={{ bg: "transparent", color: "brand.btn" }}
                            border="1px solid"
                            borderColor="brand.btn"
                        >
                            Neste
                        </Button>
                    )}
                </Flex>
                {step == 3 && (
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
