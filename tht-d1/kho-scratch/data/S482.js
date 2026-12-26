makeLesson("S482", {
  "scripts": [
    [
      0,
      [
        "flag"
      ],
      [
        "set",
        "Mở",
        4
      ],
      [
        "set",
        "Vòng",
        10
      ],
      [
        "set",
        "ChờT",
        8
      ],
      [
        "set",
        "Tổng",
        0
      ],
      [
        "set",
        "Chọn",
        0
      ],
      [
        "go",
        -120,
        -60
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
            "Chọn"
          ],
          0
        ],
        [
          [
            "set",
            "Mở",
            [
              "-",
              12,
              [
                "var",
                "Mở"
              ]
            ]
          ],
          [
            "set",
            "ChờT",
            [
              "+",
              [
                "var",
                "Mở"
              ],
              4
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
            "Chọn"
          ],
          0
        ],
        [
          [
            "set",
            "Chọn",
            1
          ],
          [
            "send",
            "Tuyến"
          ]
        ]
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
            "Chọn"
          ],
          0
        ],
        [
          [
            "set",
            "Chọn",
            2
          ],
          [
            "send",
            "Tuyến"
          ]
        ]
      ]
    ],
    [
      0,
      [
        "receive",
        "Tuyến"
      ],
      [
        "either",
        [
          "=",
          [
            "var",
            "Chọn"
          ],
          1
        ],
        [
          [
            "glide",
            0.3,
            -30,
            -60
          ],
          [
            "wait",
            [
              "/",
              [
                "-",
                [
                  "var",
                  "Mở"
                ],
                2
              ],
              5
            ]
          ],
          [
            "glide",
            0.3,
            120,
            -60
          ],
          [
            "set",
            "Tổng",
            [
              "var",
              "ChờT"
            ]
          ]
        ],
        [
          [
            "glide",
            0.3,
            -30,
            20
          ],
          [
            "glide",
            0.3,
            80,
            20
          ],
          [
            "glide",
            0.3,
            120,
            -60
          ],
          [
            "set",
            "Tổng",
            [
              "var",
              "Vòng"
            ]
          ]
        ]
      ],
      [
        "either",
        [
          ">",
          [
            "var",
            "ChờT"
          ],
          [
            "var",
            "Vòng"
          ]
        ],
        [
          [
            "say",
            "Vòng nhanh hơn"
          ]
        ],
        [
          [
            "say",
            "Chờ nhanh hơn"
          ]
        ]
      ]
    ]
  ],
  "vars": [
    "Mở",
    "ChờT",
    "Vòng",
    "Tổng",
    "Chọn"
  ],
  "lists": {
    "Dãy": []
  },
  "hiddenVars": [],
  "bugs": [
    {
      "path": [
        4,
        2,
        2,
        3
      ],
      "kind": "variable",
      "wrong": [
        "set",
        "Tổng",
        6
      ]
    }
  ],
  "count": 1,
  "tests": {
    "Mở": 4,
    "ChờT": 8,
    "Tổng": 8,
    "Chọn": 1,
    "x": 120,
    "say": "Chờ nhanh hơn"
  },
  "hint": "Quên thời gian chờ:Đổi Tổng thành Đi.",
  "positions": [
    [
      -120,
      -60
    ],
    [
      -75,
      95
    ],
    [
      100,
      95
    ]
  ],
  "upright": true,
  "sizes": [
    36,
    36,
    40
  ],
  "layers": [
    3,
    2,
    1
  ],
  "round": {
    "mode": "gesture",
    "target": 0,
    "taps": 1,
    "guide": "Bấm Xe nhỏ đổi giờ mở chắn 4 hoặc 8. Đến chắn ở giờ 2, đi nốt 4 giờ; đường vòng mất 10 giờ. Bấm Rô-bốt chọn chờ, hoặc Mốc vàng chọn đi vòng. Xe chạy theo đúng lựa chọn; đọc Tổng và so ChờT/Vòng; cờ xanh thử tuyến khác, có trường hợp chờ tốt hơn, có trường hợp vòng tốt hơn.",
    "call": "So thời gian chờ với thời gian đi vòng",
    "alt": 4,
    "gestures": [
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
          "Mở": 4,
          "ChờT": 8,
          "Tổng": 8,
          "Chọn": 1,
          "x": 120,
          "say": "Chờ nhanh hơn"
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 2
          },
          {
            "delay": 1.5
          }
        ],
        "expect": {
          "Mở": 4,
          "Tổng": 10,
          "Chọn": 2,
          "x": 120,
          "say": "Chờ nhanh hơn"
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
          },
          {
            "delay": 1.5
          }
        ],
        "expect": {
          "Mở": 8,
          "ChờT": 12,
          "Tổng": 10,
          "Chọn": 2,
          "x": 120,
          "say": "Vòng nhanh hơn"
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 0
          },
          {
            "actor": 1
          },
          {
            "delay": 2.7
          }
        ],
        "expect": {
          "Mở": 8,
          "ChờT": 12,
          "Tổng": 12,
          "Chọn": 1,
          "x": 120,
          "say": "Vòng nhanh hơn"
        }
      }
    ]
  }
});
