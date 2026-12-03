--
-- PostgreSQL database dump
--

\restrict oxl8O2AgnMHPcl9gqKQwqErfxb9q1vIkwVAdkKdpBIODGfCcIkgZ4IAUgOjL5OW

-- Dumped from database version 18.4
-- Dumped by pg_dump version 18.4

-- Started on 2026-12-03 12:06:00

SET statement_timeout = 0;
SET lock_timeout = 0;
SET idle_in_transaction_session_timeout = 0;
SET transaction_timeout = 0;
SET client_encoding = 'UTF8';
SET standard_conforming_strings = on;
SELECT pg_catalog.set_config('search_path', '', false);
SET check_function_bodies = false;
SET xmloption = content;
SET client_min_messages = warning;
SET row_security = off;

SET default_tablespace = '';

SET default_table_access_method = heap;

--
-- TOC entry 219 (class 1259 OID 16494)
-- Name: deployments; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public.deployments (
    id uuid DEFAULT gen_random_uuid() NOT NULL,
    project_name character varying(255) NOT NULL,
    status character varying(50) DEFAULT 'QUEUED'::character varying NOT NULL,
    deleted boolean DEFAULT false NOT NULL,
    created_at timestamp with time zone DEFAULT now()
);


ALTER TABLE public.deployments OWNER TO postgres;

--
-- TOC entry 4860 (class 2606 OID 16506)
-- Name: deployments deployments_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.deployments
    ADD CONSTRAINT deployments_pkey PRIMARY KEY (id);


-- Completed on 2026-12-03 12:06:01

--
-- PostgreSQL database dump complete
--

\unrestrict oxl8O2AgnMHPcl9gqKQwqErfxb9q1vIkwVAdkKdpBIODGfCcIkgZ4IAUgOjL5OW

