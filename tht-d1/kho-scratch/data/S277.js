makeLesson("S277", {
  "scripts": [
    [
      1,
      [
        "flag"
      ],
      [
        "go",
        -140,
        0
      ],
      [
        "send",
        "Đo"
      ]
    ],
    [
      1,
      [
        "click"
      ],
      [
        "until",
        [
          "not",
          [
            "pressed"
          ]
        ],
        [
          [
            "x",
            [
              "mx"
            ]
          ]
        ]
      ],
      [
        "send",
        "Đo"
      ]
    ],
    [
      2,
      [
        "click"
      ],
      [
        "send",
        "Đặt"
      ]
    ],
    [
      1,
      [
        "receive",
        "Đặt"
      ],
      [
        "go",
        -140,
        0
      ],
      [
        "send",
        "Đo"
      ]
    ],
    [
      1,
      [
        "receive",
        "Đo"
      ],
      [
        "set",
        "Khoảng",
        [
          "round",
          [
            "distance",
            "Sách"
          ]
        ]
      ],
      [
        "either",
        [
          "<",
          [
            "var",
            "Khoảng"
          ],
          55
        ],
        [
          [
            "set",
            "Mức",
            "Quá gần"
          ]
        ],
        [
          [
            "either",
            [
              ">",
              [
                "var",
                "Khoảng"
              ],
              120
            ],
            [
              [
                "set",
                "Mức",
                "Tối"
              ]
            ],
            [
              [
                "set",
                "Mức",
                "Dịu"
              ]
            ]
          ]
        ]
      ],
      [
        "send",
        "Sáng"
      ]
    ],
    [
      3,
      [
        "receive",
        "Sáng"
      ],
      [
        "either",
        [
          "=",
          [
            "var",
            "Mức"
          ],
          "Dịu"
        ],
        [
          [
            "effect",
            "brightness",
            20
          ]
        ],
        [
          [
            "either",
            [
              "=",
              [
                "var",
                "Mức"
              ],
              "Tối"
            ],
            [
              [
                "effect",
                "brightness",
                -45
              ]
            ],
            [
              [
                "effect",
                "brightness",
                70
              ]
            ]
          ]
        ]
      ]
    ],
    [
      0,
      [
        "receive",
        "Sáng"
      ],
      [
        "say",
        [
          "var",
          "Mức"
        ]
      ]
    ]
  ],
  "vars": [
    "Khoảng",
    "Mức"
  ],
  "lists": {},
  "hiddenVars": [],
  "bugs": [
    {
      "path": [
        4,
        3,
        3,
        0,
        1
      ],
      "kind": "condition",
      "wrong": [
        ">",
        [
          "var",
          "Khoảng"
        ],
        70
      ]
    }
  ],
  "count": 1,
  "tests": {
    "Khoảng": 90,
    "Mức": "Dịu",
    "other": 35,
    "say": "Dịu",
    "bookBrightness": 20
  },
  "hint": "Hai ranh giới:Thử ngay x=5 và x=70.",
  "positions": [
    [
      -155,
      -105
    ],
    [
      -140,
      0
    ],
    [
      -150,
      100
    ],
    [
      125,
      0
    ]
  ],
  "upright": true,
  "sizes": [
    28,
    40,
    50,
    80
  ],
  "round": {
    "mode": "gesture",
    "target": 0,
    "taps": 1,
    "guide": "Giữ kéo Đèn theo hàng ngang, Sách ở x=125. Khi thả, tính khoảng cách thật đến Sách: dưới 55 là quá gần, từ 55 đến 120 là sáng dịu, xa hơn 120 là tối. Mốc vàng đặt lại đèn; xem Mức và độ sáng của Sách.",
    "call": "Sách sáng dịu ở khoảng đọc vừa",
    "alt": 4,
    "gestures": [
      {
        "kind": "timeline",
        "steps": [
          {
            "drag": [
              [
                -140,
                0
              ],
              [
                -30,
                0
              ],
              [
                35,
                0
              ]
            ],
            "startActor": 1
          }
        ],
        "expect": {
          "Khoảng": 90,
          "Mức": "Dịu",
          "other": 35,
          "say": "Dịu",
          "bookBrightness": 20
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "drag": [
              [
                -140,
                0
              ],
              [
                20,
                0
              ],
              [
                100,
                0
              ]
            ],
            "startActor": 1
          }
        ],
        "expect": {
          "Khoảng": 25,
          "Mức": "Quá gần",
          "other": 100,
          "bookBrightness": 70
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "drag": [
              [
                -140,
                0
              ],
              [
                -80,
                0
              ],
              [
                -20,
                0
              ]
            ],
            "startActor": 1
          }
        ],
        "expect": {
          "Khoảng": 145,
          "Mức": "Tối",
          "other": -20,
          "bookBrightness": -45
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "drag": [
              [
                -140,
                0
              ],
              [
                35,
                0
              ]
            ],
            "startActor": 1
          },
          {
            "actor": 2
          }
        ],
        "expect": {
          "Khoảng": 265,
          "Mức": "Tối",
          "other": -140
        }
      }
    ]
  },
  "printCompact": true
});
