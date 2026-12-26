makeLesson("S428", {
  "scripts": [
    [
      0,
      [
        "flag"
      ],
      [
        "set",
        "Tuyến",
        1
      ],
      [
        "send",
        "Đổi"
      ]
    ],
    [
      0,
      [
        "click"
      ],
      [
        "set",
        "Tuyến",
        [
          "-",
          3,
          [
            "var",
            "Tuyến"
          ]
        ]
      ],
      [
        "send",
        "Đổi"
      ]
    ],
    [
      3,
      [
        "receive",
        "Đổi"
      ],
      [
        "wear",
        [
          "var",
          "Tuyến"
        ]
      ]
    ],
    [
      2,
      [
        "click"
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
        "clear"
      ],
      [
        "up"
      ],
      [
        "go",
        -120,
        -48
      ],
      [
        "set",
        "Dài",
        0
      ],
      [
        "set",
        "i",
        2
      ],
      [
        "penColor",
        "#236d96"
      ],
      [
        "width",
        3
      ],
      [
        "down"
      ],
      [
        "repeat",
        4,
        [
          [
            "either",
            [
              "=",
              [
                "var",
                "Tuyến"
              ],
              1
            ],
            [
              [
                "go",
                [
                  "item",
                  [
                    "var",
                    "i"
                  ],
                  "XA"
                ],
                [
                  "item",
                  [
                    "var",
                    "i"
                  ],
                  "YA"
                ]
              ],
              [
                "add",
                "Dài",
                [
                  "item",
                  [
                    "var",
                    "i"
                  ],
                  "DA"
                ]
              ]
            ],
            [
              [
                "go",
                [
                  "item",
                  [
                    "var",
                    "i"
                  ],
                  "XA"
                ],
                [
                  "item",
                  [
                    "var",
                    "i"
                  ],
                  "YB"
                ]
              ],
              [
                "add",
                "Dài",
                [
                  "item",
                  [
                    "var",
                    "i"
                  ],
                  "DB"
                ]
              ]
            ]
          ],
          [
            "add",
            "i",
            1
          ]
        ]
      ],
      [
        "up"
      ],
      [
        "set",
        "Dài",
        [
          "round",
          [
            "var",
            "Dài"
          ]
        ]
      ],
      [
        "set",
        "Thẳng",
        240
      ],
      [
        "set",
        "Chênh",
        [
          "-",
          [
            "var",
            "Dài"
          ],
          [
            "var",
            "Thẳng"
          ]
        ]
      ],
      [
        "penColor",
        "#d59036"
      ],
      [
        "down"
      ],
      [
        "go",
        -120,
        -48
      ],
      [
        "up"
      ]
    ]
  ],
  "vars": [
    "Tuyến",
    "Dài",
    "Thẳng",
    "Chênh",
    "i"
  ],
  "lists": {
    "XA": [
      -120,
      -60,
      0,
      60,
      120
    ],
    "YA": [
      -48,
      32,
      57,
      32,
      -48
    ],
    "YB": [
      -48,
      7,
      32,
      7,
      -48
    ],
    "DA": [
      0,
      100,
      65,
      65,
      100
    ],
    "DB": [
      0,
      81.394,
      65,
      65,
      81.394
    ]
  },
  "hiddenVars": [
    "i"
  ],
  "bugs": [
    {
      "path": [
        4,
        13
      ],
      "kind": "variable",
      "wrong": [
        "set",
        "Thẳng",
        200
      ]
    }
  ],
  "count": 1,
  "tests": {
    "Tuyến": 1,
    "Dài": 330,
    "Thẳng": 240,
    "Chênh": 90,
    "penLength": 570
  },
  "hint": "Đường nhiều mốc:Thêm mốc giữa hai đoạn để đo sát đường cong.",
  "positions": [
    [
      -150,
      -105
    ],
    [
      -150,
      -48
    ],
    [
      150,
      -110
    ],
    [
      0,
      12
    ]
  ],
  "upright": true,
  "sizes": [
    27,
    25,
    70,
    100
  ],
  "layers": [
    3,
    4,
    3,
    1
  ],
  "round": {
    "mode": "gesture",
    "target": 0,
    "taps": 1,
    "guide": "Bấm Bạn nhỏ để đổi đường cong cao/thấp. Bấm Thước: Bút đi qua năm mốc trên đường cong, cộng độ dài giữa các mốc theo số đo từng đoạn (đã đo trước). Sau đó vẽ đường thẳng nối hai đầu để so. Đường cong cao dài hơn; số đo là gần đúng theo đoạn gấp khúc.",
    "call": "So với khoảng thẳng nối hai đầu",
    "alt": 4,
    "gestures": [
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 2
          }
        ],
        "expect": {
          "Tuyến": 1,
          "Dài": 330,
          "Thẳng": 240,
          "Chênh": 90,
          "penLength": 570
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
          "Tuyến": 2,
          "Dài": 293,
          "Thẳng": 240,
          "Chênh": 53
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 2
          },
          {
            "actor": 0
          },
          {
            "actor": 2
          }
        ],
        "expect": {
          "Tuyến": 2,
          "Dài": 293,
          "Thẳng": 240,
          "Chênh": 53,
          "x": -150
        }
      }
    ]
  },
  "varPositions": {
    "Tuyến": [
      6,
      6
    ],
    "Dài": [
      145,
      6
    ],
    "Thẳng": [
      285,
      6
    ],
    "Chênh": [
      6,
      34
    ]
  },
  "printCompact": true,
  "pen": true
});
