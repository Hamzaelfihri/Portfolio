"use client";
import ProjectCard from "@/components/project_card/card";
import React from "react";

export default function page() {
  return (
    <div className="grid sm:grid-cols-3 gap-10 px-6 md:px-12 py-16 max-w-7xl mx-auto">
      {/* left column */}
      <div className="grid grid-flow-row gap-10 order-2 sm:order-1">
        <ProjectCard
          link="https://github.com/Hamzaelfihri/StayEase-FullStack-Hotel-Booking-Platform-Laravel-React-"
          title="Plateforme de Réservation de Services"
          description="Développement Full Stack React.js + Laravel – Plateforme SaaS complète – Intégration API – Panneau admin – CRUD sécurisé JWT"
          imageUrl="/projects/reservation-dashboard.png"
        />

        <ProjectCard
          link="https://github.com/hamzaelfehrii/agricultural-management"
          title="Application de Gestion de Produits Agricoles"
          description="Interface CRUD PHP/MySQL – Catalogue avec filtres avancés et recherche – Système panier et validation commandes – Optimisation SQL"
          imageUrl="/projects/agri-management.png"
        />
      </div>

      {/* right column */}
      <div className="grid sm:col-span-2 order-1 sm:order-2 gap-10">
        {/* ✅ Titre centré sur sa ligne */}
        <div className="col-span-full flex justify-center mb-14">
          <h1 className="uppercase text-4xl font-bold text-center">
            All Projects
          </h1>
        </div>

        {/* ✅ Cartes projets */}
        <div className="grid sm:grid-cols-2 gap-10">
          <ProjectCard
            link="https://github.com/Hamzaelfihri/Laravel-React-E-Commerce"
            title="Plateforme E-commerce Full Stack"
            description="Laravel 10 • React.js • Redux • MySQL • Stripe API – Paiement sécurisé – Dashboard admin"
            imageUrl="/projects/ecommerce-dashboard.png"
          />

          <ProjectCard
            link="https://github.com/hamzaelfehrii/chatbot-ia"
            title="Chatbot IA Personnalisé"
            description="Python • NLP • JSON – Moteur conversationnel avec traitement du langage naturel"
            imageUrl="/projects/chatbot-interface.jpg"
          />

          <ProjectCard
            link="https://github.com/Hamzaelfihri/social-network-fullstack"
            title="Réseau Social Full Stack"
            description="Symfony 7 · API Platform · React · PostgreSQL · Docker · JWT · OpenAPI · Tailwind CSS• API REST sécurisée (JWT + refresh) avec gestion des utilisateurs, posts, commentaires, likes et follows• Implémentation d’un feed personnalisé, filtres et pagination + upload d’images (Base64)• Frontend React responsive (Feed, Explore, Profil) avec intégration API via Axioq• Panel d’administration (EasyAdmin) et documentation API avec OpenAPI / Swagger"
            imageUrl="/projects/image.png"
          />

          {/* ✅ EcoTrack = In Progress */}
          <ProjectCard
            link="https://github.com/souf21/ecotrack-db-SAH"
            title="EcoTrack – Gestion Déchets Intelligents"
            description="Microservices IoT/Supabase – Dashboard conteneurs, graphiques remplissage, stats tournées, analytics"
            imageUrl="/projects/ecotrack-dashboard.png"
          />
        </div>
      </div>
    </div>
  );
}
