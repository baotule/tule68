makeLesson("S427", {
  "scripts": [
    [
      0,
      [
        "flag"
      ],
      [
        "set",
        "Mùa",
        1
      ],
      [
        "set",
        "Lá",
        4
      ],
      [
        "set",
        "Trơ",
        "Chưa"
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
        "set",
        "Mùa",
        [
          "+",
          [
            "mod",
            [
              "var",
              "Mùa"
            ],
            4
          ],
          1
        ]
      ],
      [
        "set",
        "Lá",
        [
          "item",
          [
            "var",
            "Mùa"
          ],
          "Số lá"
        ]
      ],
      [
        "if",
        [
          "=",
          [
            "var",
            "Lá"
          ],
          0
        ],
        [
          [
            "if",
            [
              "=",
              [
                "var",
                "Trơ"
              ],
              "Chưa"
            ],
            [
              [
                "set",
                "Trơ",
                [
                  "item",
                  [
                    "var",
                    "Mùa"
                  ],
                  "Mùa"
                ]
              ]
            ]
          ]
        ]
      ],
      [
        "push",
        [
          "item",
          [
            "var",
            "Mùa"
          ],
          "Mùa"
        ],
        "Dãy"
      ],
      [
        "send",
        "Đổi lá"
      ]
    ],
    [
      2,
      [
        "flag"
      ],
      [
        "go",
        -75,
        55
      ],
      [
        "show"
      ],
      [
        "wear",
        "Một"
      ],
      [
        "repeat",
        3,
        [
          [
            "clone",
            "_myself_"
          ],
          [
            "dx",
            50
          ]
        ]
      ]
    ],
    [
      2,
      [
        "receive",
        "Đổi lá"
      ],
      [
        "either",
        [
          "=",
          [
            "var",
            "Lá"
          ],
          0
        ],
        [
          [
            "hide"
          ]
        ],
        [
          [
            "either",
            [
              "=",
              [
                "var",
                "Mùa"
              ],
              3
            ],
            [
              [
                "wear",
                "Hai"
              ],
              [
                "effect",
                "COLOR",
                25
              ],
              [
                "either",
                [
                  ">",
                  [
                    "pos"
                  ],
                  0
                ],
                [
                  [
                    "hide"
                  ]
                ],
                [
                  [
                    "show"
                  ]
                ]
              ]
            ],
            [
              [
                "wear",
                "Một"
              ],
              [
                "effect",
                "COLOR",
                [
                  "×",
                  30,
                  [
                    "-",
                    [
                      "var",
                      "Mùa"
                    ],
                    1
                  ]
                ]
              ],
              [
                "show"
              ]
            ]
          ]
        ]
      ]
    ]
  ],
  "vars": [
    "Mùa",
    "Lá",
    "Trơ"
  ],
  "lists": {
    "Mùa": [
      "Xuân",
      "Hạ",
      "Thu",
      "Đông"
    ],
    "Số lá": [
      4,
      4,
      2,
      0
    ],
    "Dãy": []
  },
  "hiddenVars": [],
  "bugs": [
    {
      "path": [
        1,
        3
      ],
      "kind": "variable",
      "wrong": [
        "set",
        "Lá",
        4
      ]
    }
  ],
  "count": 1,
  "tests": {
    "Mùa": 4,
    "Lá": 0,
    "Trơ": "Đông",
    "leafCount": 0,
    "list": "Hạ,Thu,Đông"
  },
  "hint": "Thay mùa:Thử Thu còn một lá.",
  "positions": [
    [
      145,
      -100
    ],
    [
      150,
      115
    ],
    [
      -75,
      55
    ],
    [
      0,
      8
    ]
  ],
  "upright": true,
  "sizes": [
    30,
    30,
    55,
    100
  ],
  "layers": [
    3,
    3,
    4,
    1
  ],
  "round": {
    "mode": "gesture",
    "target": 0,
    "taps": 1,
    "guide": "Cờ xanh là Xuân, bốn lá. Bấm Mặt Trời lần lượt sang Hạ, Thu, Đông; lá chuyển màu, Thu còn hai và Đông rụng hết. Ghi tên mùa đầu tiên cây trơ lá, sang Xuân mọc lại nhưng giữ mốc đầu tiên.",
    "call": "Ghi mùa đầu tiên cành trơ lá",
    "alt": 4,
    "gestures": [
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 1
          },
          {
            "actor": 1
          },
          {
            "actor": 1
          }
        ],
        "expect": {
          "Mùa": 4,
          "Lá": 0,
          "Trơ": "Đông",
          "leafCount": 0,
          "list": "Hạ,Thu,Đông"
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 1
          }
        ],
        "expect": {
          "Mùa": 2,
          "Lá": 4,
          "Trơ": "Chưa",
          "leafCount": 4,
          "list": "Hạ"
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 1
          },
          {
            "actor": 1
          }
        ],
        "expect": {
          "Mùa": 3,
          "Lá": 2,
          "leafCount": 2,
          "list": "Hạ,Thu"
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 1
          },
          {
            "actor": 1
          },
          {
            "actor": 1
          },
          {
            "actor": 1
          }
        ],
        "expect": {
          "Mùa": 1,
          "Lá": 4,
          "Trơ": "Đông",
          "leafCount": 4
        }
      }
    ]
  },
  "visibleLists": {
    "Dãy": [
      6,
      125,
      130,
      145
    ]
  }
});
