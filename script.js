{\rtf1\ansi\ansicpg1252\cocoartf2822
\cocoatextscaling0\cocoaplatform0{\fonttbl\f0\fswiss\fcharset0 Helvetica;}
{\colortbl;\red255\green255\blue255;}
{\*\expandedcolortbl;;}
\paperw11900\paperh16840\margl1440\margr1440\vieww11520\viewh8400\viewkind0
\pard\tx720\tx1440\tx2160\tx2880\tx3600\tx4320\tx5040\tx5760\tx6480\tx7200\tx7920\tx8640\pardirnatural\partightenfactor0

\f0\fs24 \cf0 // \uc0\u1055 \u1088 \u1086 \u1074 \u1077 \u1088 \u1103 \u1077 \u1084 , \u1079 \u1072 \u1087 \u1091 \u1097 \u1077 \u1085 \u1086  \u1083 \u1080  \u1074 \u1085 \u1091 \u1090 \u1088 \u1080  Telegram\
if (window.Telegram?.WebApp) \{\
    const tg = window.Telegram.WebApp;\
    tg.ready();\
    console.log("Mini App \uc0\u1079 \u1072 \u1087 \u1091 \u1097 \u1077 \u1085 \u1086  \u1074 \u1085 \u1091 \u1090 \u1088 \u1080  Telegram");\
\} else \{\
    console.log("\uc0\u1047 \u1072 \u1087 \u1091 \u1089 \u1082  \u1074 \u1085 \u1077  Telegram, \u1086 \u1073 \u1099 \u1095 \u1085 \u1099 \u1081  \u1073 \u1088 \u1072 \u1091 \u1079 \u1077 \u1088 ");\
\}\
\
document.getElementById("startBtn").addEventListener("click", () => \{\
    alert("\uc0\u1055 \u1088 \u1080 \u1083 \u1086 \u1078 \u1077 \u1085 \u1080 \u1077  \u1079 \u1072 \u1087 \u1091 \u1097 \u1077 \u1085 \u1086 !");\
\});\
}