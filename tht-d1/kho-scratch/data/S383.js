makeLesson("S383", {
  "scripts": [
    [
      1,
      [
        "flag"
      ],
      [
        "set",
        "Vòng",
        0
      ],
      [
        "set",
        "Dài",
        0
      ],
      [
        "set",
        "Chờ",
        0
      ],
      [
        "set",
        "Đến",
        0
      ],
      [
        "set",
        "Bận",
        0
      ],
      [
        "wipe",
        "Dãy"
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
            "Vòng",
            [
              "-",
              1,
              [
                "var",
                "Vòng"
              ]
            ]
          ]
        ]
      ]
    ],
    [
      3,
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
            "wipe",
            "Dãy"
          ],
          [
            "set",
            "Đến",
            0
          ],
          [
            "set",
            "Dài",
            0
          ],
          [
            "set",
            "Chờ",
            0
          ]
        ]
      ]
    ],
    [
      0,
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
            "together",
            "Đi"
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
        -170,
        -45
      ],
      [
        "either",
        [
          "=",
          [
            "var",
            "Vòng"
          ],
          0
        ],
        [
          [
            "set",
            "Dài",
            200
          ],
          [
            "set",
            "Chờ",
            4
          ],
          [
            "wait",
            1
          ],
          [
            "glide",
            0.5,
            30,
            -45
          ]
        ],
        [
          [
            "set",
            "Dài",
            300
          ],
          [
            "set",
            "Chờ",
            1
          ],
          [
            "wait",
            0.25
          ],
          [
            "glide",
            0.125,
            -170,
            5
          ],
          [
            "glide",
            0.5,
            30,
            5
          ],
          [
            "glide",
            0.125,
            30,
            -45
          ]
        ]
      ],
      [
        "set",
        "Đến",
        [
          "+",
          [
            "var",
            "Chờ"
          ],
          [
            "/",
            [
              "var",
              "Dài"
            ],
            100
          ]
        ]
      ],
      [
        "push",
        [
          "var",
          "Đến"
        ],
        "Dãy"
      ],
      [
        "set",
        "Bận",
        0
      ]
    ]
  ],
  "vars": [
    "Vòng",
    "Dài",
    "Chờ",
    "Đến",
    "Bận"
  ],
  "lists": {
    "Dãy": []
  },
  "hiddenVars": [
    "Bận"
  ],
  "bugs": [
    {
      "path": [
        4,
        4
      ],
      "kind": "variable",
      "wrong": [
        "set",
        "Đến",
        [
          "var",
          "Chờ"
        ]
      ]
    }
  ],
  "count": 1,
  "tests": {
    "Vòng": 1,
    "Dài": 300,
    "Chờ": 1,
    "Đến": 4,
    "x": 30,
    "y": -45,
    "list": "6,4"
  },
  "hint": "Tuyến mới:Thử chờ tuyến thẳng giảm còn 1 nhịp.",
  "positions": [
    [
      -170,
      -45
    ],
    [
      170,
      -100
    ],
    [
      30,
      62
    ],
    [
      0,
      -120
    ]
  ],
  "upright": true,
  "sizes": [
    23,
    25,
    65,
    70
  ],
  "round": {
    "mode": "gesture",
    "target": 0,
    "taps": 1,
    "guide": "Bấm Rô-bốt chọn đi thẳng hay đi vòng. Xe tới đích theo đường thực: thẳng đi 200 bước, chờ 4 nhịp và chạy 2 nhịp; vòng đi 300 bước, chờ 1 nhịp, chạy 3 nhịp. Một nhịp 0,25 giây. Sổ ghi giờ đến theo thứ tự thử tuyến. Bấm nút xóa để so lại.",
    "call": "So giờ đến qua từng ngã",
    "alt": 4,
    "gestures": [
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 0
          },
          {
            "delay": 2
          },
          {
            "actor": 1
          },
          {
            "actor": 0
          },
          {
            "delay": 1.5
          }
        ],
        "expect": {
          "Vòng": 1,
          "Dài": 300,
          "Chờ": 1,
          "Đến": 4,
          "x": 30,
          "y": -45,
          "list": "6,4"
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 0
          },
          {
            "delay": 2
          }
        ],
        "expect": {
          "Vòng": 0,
          "Dài": 200,
          "Chờ": 4,
          "Đến": 6,
          "x": 30,
          "y": -45,
          "list": "6"
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 1
          },
          {
            "actor": 0
          },
          {
            "delay": 1.5
          }
        ],
        "expect": {
          "Vòng": 1,
          "Dài": 300,
          "Đến": 4,
          "x": 30,
          "y": -45,
          "list": "4"
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 0
          },
          {
            "delay": 2
          },
          {
            "actor": 3
          }
        ],
        "expect": {
          "Đến": 0,
          "Dài": 0,
          "list": ""
        }
      }
    ]
  },
  "visibleLists": {
    "Dãy": [
      315,
      6,
      150,
      140
    ]
  },
  "varPositions": {
    "Vòng": [
      6,
      6
    ],
    "Dài": [
      120,
      6
    ],
    "Chờ": [
      6,
      34
    ],
    "Đến": [
      120,
      34
    ]
  },
  "printCompact": true
});
