makeLesson("S037", {
  "scripts": [
    [
      2,
      [
        "flag"
      ],
      [
        "set",
        "N",
        4
      ],
      [
        "set",
        "Cánh",
        0
      ],
      [
        "set",
        "Góc",
        90
      ],
      [
        "set",
        "Bước",
        90
      ],
      [
        "dir",
        90
      ],
      [
        "show"
      ]
    ],
    [
      0,
      [
        "click"
      ],
      [
        "set",
        "N",
        [
          "+",
          4,
          [
            "mod",
            [
              "-",
              [
                "var",
                "N"
              ],
              3
            ],
            3
          ]
        ]
      ],
      [
        "send",
        "Mới"
      ]
    ],
    [
      1,
      [
        "click"
      ],
      [
        "send",
        "Mới"
      ]
    ],
    [
      2,
      [
        "receive",
        "Mới"
      ],
      [
        "remove"
      ],
      [
        "set",
        "Cánh",
        0
      ],
      [
        "set",
        "Góc",
        90
      ],
      [
        "set",
        "Bước",
        [
          "/",
          360,
          [
            "var",
            "N"
          ]
        ]
      ],
      [
        "dir",
        90
      ],
      [
        "show"
      ]
    ],
    [
      2,
      [
        "click"
      ],
      [
        "if",
        [
          "và",
          [
            "<",
            [
              "var",
              "Cánh"
            ],
            [
              "var",
              "N"
            ]
          ],
          [
            "=",
            [
              "heading"
            ],
            [
              "var",
              "Góc"
            ]
          ]
        ],
        [
          [
            "add",
            "Cánh",
            1
          ],
          [
            "clone",
            "_myself_"
          ],
          [
            "add",
            "Góc",
            [
              "var",
              "Bước"
            ]
          ],
          [
            "if",
            [
              ">",
              [
                "var",
                "Góc"
              ],
              180
            ],
            [
              [
                "add",
                "Góc",
                -360
              ]
            ]
          ],
          [
            "dir",
            [
              "var",
              "Góc"
            ]
          ],
          [
            "if",
            [
              "=",
              [
                "var",
                "Cánh"
              ],
              [
                "var",
                "N"
              ]
            ],
            [
              [
                "hide"
              ],
              [
                "send",
                "Đủ"
              ]
            ]
          ]
        ]
      ]
    ],
    [
      3,
      [
        "receive",
        "Đủ"
      ],
      [
        "say",
        "Khép vòng"
      ]
    ]
  ],
  "vars": [
    "Cánh",
    "Góc",
    "N",
    "Bước"
  ],
  "lists": {},
  "hiddenVars": [
    "Bước"
  ],
  "bugs": [
    {
      "path": [
        4,
        2,
        2,
        0
      ],
      "kind": "variable",
      "wrong": [
        "add",
        "Cánh",
        2
      ]
    }
  ],
  "count": 1,
  "tests": {
    "N": 4,
    "Cánh": 4,
    "say": "Khép vòng",
    "petals": 4,
    "petalDirs": "-90,0,90,180"
  },
  "hint": "Đổi số cánh:Thử 8 cánh, góc 45 độ.",
  "positions": [
    [
      -170,
      -100
    ],
    [
      170,
      -105
    ],
    [
      0,
      0
    ],
    [
      0,
      0
    ]
  ],
  "upright": false,
  "sizes": [
    24,
    25,
    100,
    65
  ],
  "layers": [
    3,
    4,
    1,
    2
  ],
  "round": {
    "mode": "gesture",
    "target": 0,
    "taps": 1,
    "guide": "Bấm Ong để chọn 4, 5 hoặc 6 cánh; Bướm đặt lại cùng số cánh. Bấm cánh hồng ngoài nhụy: cánh quay từng góc 360 chia số cánh và để lại một cánh đã đặt. Khi đủ, bông hoa khép một vòng, không thêm cánh nữa.",
    "call": "Cánh cuối khép thành vòng",
    "alt": 4,
    "gestures": [
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 2
          },
          {
            "actor": 2
          },
          {
            "actor": 2
          },
          {
            "actor": 2
          }
        ],
        "expect": {
          "N": 4,
          "Cánh": 4,
          "say": "Khép vòng",
          "petals": 4,
          "petalDirs": "-90,0,90,180"
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 2
          },
          {
            "actor": 2
          }
        ],
        "expect": {
          "N": 4,
          "Cánh": 2,
          "Góc": -90,
          "petals": 3
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 0
          },
          {
            "actor": 2
          }
        ],
        "expect": {
          "N": 5,
          "Cánh": 1,
          "Góc": 162,
          "petals": 2
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 0
          },
          {
            "actor": 0
          },
          {
            "actor": 2
          },
          {
            "actor": 2
          }
        ],
        "expect": {
          "N": 6,
          "Cánh": 2,
          "Góc": -150,
          "petals": 3
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 2
          },
          {
            "actor": 2
          },
          {
            "actor": 1
          },
          {
            "actor": 2
          }
        ],
        "expect": {
          "N": 4,
          "Cánh": 1,
          "Góc": 180,
          "petals": 2
        }
      }
    ]
  },
  "printCompact": true,
  "rotationStyle": "all around"
});
