makeLesson("S430", {
  "scripts": [
    [
      2,
      [
        "flag"
      ],
      [
        "set",
        "Chèo",
        20
      ],
      [
        "wear",
        "Một"
      ],
      [
        "set",
        "Dòng",
        40
      ],
      [
        "set",
        "Bận",
        0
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
          "=",
          [
            "var",
            "Bận"
          ],
          0
        ],
        [
          [
            "nextCostume"
          ],
          [
            "set",
            "Chèo",
            [
              "×",
              20,
              [
                "costume",
                "number"
              ]
            ]
          ]
        ]
      ]
    ],
    [
      1,
      [
        "click"
      ],
      [
        "if",
        [
          "=",
          [
            "var",
            "Bận"
          ],
          0
        ],
        [
          [
            "set",
            "Bận",
            1
          ],
          [
            "send",
            "Đi"
          ],
          [
            "set",
            "Bận",
            0
          ]
        ]
      ]
    ],
    [
      0,
      [
        "receive",
        "Đi"
      ],
      [
        "go",
        -60,
        -30
      ],
      [
        "set",
        "Đã đi",
        0
      ],
      [
        "set",
        "Bước",
        [
          "-",
          [
            "var",
            "Chèo"
          ],
          [
            "var",
            "Dòng"
          ]
        ]
      ],
      [
        "repeat",
        3,
        [
          [
            "glide",
            0.3,
            [
              "+",
              [
                "pos"
              ],
              [
                "var",
                "Bước"
              ]
            ],
            -30
          ],
          [
            "add",
            "Đã đi",
            [
              "var",
              "Bước"
            ]
          ]
        ]
      ],
      [
        "either",
        [
          "=",
          [
            "var",
            "Bước"
          ],
          0
        ],
        [
          [
            "set",
            "Kết quả",
            "Đứng yên"
          ]
        ],
        [
          [
            "either",
            [
              ">",
              [
                "var",
                "Bước"
              ],
              0
            ],
            [
              [
                "set",
                "Kết quả",
                "Tới bến"
              ]
            ],
            [
              [
                "set",
                "Kết quả",
                "Trôi lùi"
              ]
            ]
          ]
        ]
      ],
      [
        "say",
        [
          "var",
          "Kết quả"
        ]
      ]
    ]
  ],
  "vars": [
    "Chèo",
    "Dòng",
    "Bước",
    "Đã đi",
    "Kết quả",
    "Bận"
  ],
  "lists": {},
  "hiddenVars": [
    "Bận"
  ],
  "bugs": [
    {
      "path": [
        3,
        4
      ],
      "kind": "variable",
      "wrong": [
        "set",
        "Bước",
        [
          "+",
          [
            "var",
            "Chèo"
          ],
          [
            "var",
            "Dòng"
          ]
        ]
      ]
    }
  ],
  "count": 1,
  "tests": {
    "Chèo": 60,
    "Bước": 20,
    "Đã đi": 60,
    "x": 0,
    "Kết quả": "Tới bến"
  },
  "hint": "Nước yếu:Thử dòng bằng 30 và dự đoán vị trí.",
  "positions": [
    [
      -60,
      -30
    ],
    [
      175,
      -125
    ],
    [
      0,
      -130
    ],
    [
      0,
      75
    ]
  ],
  "upright": true,
  "sizes": [
    25,
    25,
    100,
    100
  ],
  "round": {
    "mode": "gesture",
    "target": 0,
    "taps": 1,
    "guide": "Bấm thẻ lực chèo 20,40,60; dòng ngược cố định 40. Bấm Cá để thuyền xuất phát x=-60, mỗi nhịp đi Chèo−Dòng, ba nhịp. Thuyền tới x=0 là tới bến, x=-60 đứng yên, nhỏ hơn là trôi lùi. Đợi hết lượt mới đổi lực.",
    "call": "Báo tới bến, đứng yên hoặc trôi lùi",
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
            "actor": 1
          },
          {
            "delay": 1.5
          }
        ],
        "expect": {
          "Chèo": 60,
          "Bước": 20,
          "Đã đi": 60,
          "x": 0,
          "Kết quả": "Tới bến"
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 2
          },
          {
            "actor": 1
          },
          {
            "delay": 1.5
          }
        ],
        "expect": {
          "Chèo": 40,
          "Bước": 0,
          "Đã đi": 0,
          "x": -60,
          "Kết quả": "Đứng yên"
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 1
          },
          {
            "delay": 1.5
          }
        ],
        "expect": {
          "Chèo": 20,
          "Bước": -20,
          "Đã đi": -60,
          "x": -120,
          "Kết quả": "Trôi lùi"
        }
      }
    ]
  }
});
